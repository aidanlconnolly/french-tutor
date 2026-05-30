import Anthropic from "@anthropic-ai/sdk";

/**
 * Single shared client. Reads ANTHROPIC_API_KEY at first use.
 */
let _client: Anthropic | undefined;
function client(): Anthropic {
  if (!_client) {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      throw new Error(
        "ANTHROPIC_API_KEY is not set. Add it to .env.local (see .env.local.example).",
      );
    }
    _client = new Anthropic({ apiKey });
  }
  return _client;
}

/**
 * Shape we get back from Claude for a French word lookup. Mirrors the
 * input_schema below — keep them in sync.
 */
export type WordLookup = {
  lemma: string;
  pos:
    | "verb"
    | "noun"
    | "adjective"
    | "adverb"
    | "pronoun"
    | "preposition"
    | "conjunction"
    | "article"
    | "interjection"
    | "phrase"
    | "other";
  gender?: "m" | "f";
  translation: string;
  definition: string;
  conjugation?: Record<string, Record<string, string>>;
  examples: Array<{ fr: string; en: string }>;
  grammar_notes?: string;
};

const WORD_TOOL = {
  name: "record_word_definition",
  description:
    "Record the lemma, part of speech, English translation, definition, conjugation table (for verbs), example sentences, and grammar notes for the given French word.",
  input_schema: {
    type: "object" as const,
    properties: {
      lemma: {
        type: "string",
        description:
          "Canonical dictionary form. Verbs in the infinitive (e.g. 'aller', not 'vais'). Nouns in the masculine singular for both-gendered, otherwise singular. Adjectives in masculine singular.",
      },
      pos: {
        type: "string",
        enum: [
          "verb",
          "noun",
          "adjective",
          "adverb",
          "pronoun",
          "preposition",
          "conjunction",
          "article",
          "interjection",
          "phrase",
          "other",
        ],
      },
      gender: {
        type: "string",
        enum: ["m", "f"],
        description: "Grammatical gender. Only set for nouns.",
      },
      translation: {
        type: "string",
        description:
          "Concise English gloss (1–6 words). For verbs, include 'to' (e.g. 'to go').",
      },
      definition: {
        type: "string",
        description:
          "Fuller English-language definition, 1–2 sentences. Mention any common idiomatic uses.",
      },
      conjugation: {
        type: "object",
        description:
          "Required for verbs only. Keys are tenses ('présent', 'passé composé', 'imparfait', 'futur simple'). Each value is an object keyed by person ('je', 'tu', 'il/elle', 'nous', 'vous', 'ils/elles') with the conjugated form as the value. For 'passé composé' include the auxiliary (e.g. 'je suis allé/e').",
        additionalProperties: {
          type: "object",
          additionalProperties: { type: "string" },
        },
      },
      examples: {
        type: "array",
        description:
          "Exactly 2 example sentences. Each has a French sentence using a common form of the word and an English translation. Keep sentences A2–B1 friendly.",
        items: {
          type: "object",
          properties: {
            fr: { type: "string" },
            en: { type: "string" },
          },
          required: ["fr", "en"],
        },
        minItems: 2,
        maxItems: 2,
      },
      grammar_notes: {
        type: "string",
        description:
          "Brief English-language note about quirks: irregular plurals, takes être in compound tenses, false friend, register, liaison, etc. Omit if nothing noteworthy.",
      },
    },
    required: ["lemma", "pos", "translation", "definition", "examples"],
  },
};

const SYSTEM = `You are a meticulous French-language reference for an A2–B1 English-speaking learner. Always respond by calling the record_word_definition tool. Be concise but accurate. Lemmatize: if given an inflected form, report the dictionary lemma. French text uses correct diacritics (à â é è ê ë î ï ô ù û ü ç).`;

export async function lookupFrenchWord(args: {
  surface: string;
  sentence: string;
}): Promise<WordLookup> {
  const { surface, sentence } = args;
  const userMsg = `French word as encountered: "${surface}"
Source sentence: "${sentence}"

Record the lemma and its English-language reference info via the tool.`;

  const response = await client().messages.create({
    model: "claude-haiku-4-5",
    max_tokens: 2048,
    system: SYSTEM,
    tools: [WORD_TOOL],
    tool_choice: { type: "tool", name: WORD_TOOL.name },
    messages: [{ role: "user", content: userMsg }],
  });

  const toolUse = response.content.find((b) => b.type === "tool_use");
  if (!toolUse || toolUse.type !== "tool_use") {
    throw new Error(
      `Claude did not call the tool. Stop reason: ${response.stop_reason}`,
    );
  }
  return toolUse.input as WordLookup;
}

/* ─────────── Translation grading ─────────── */

export type TranslationGrade = {
  score: 0 | 1 | 2;
  corrected?: string;
  feedback: string;
  miss_lemmas?: string[];
};

const GRADE_TOOL = {
  name: "grade_translation",
  description:
    "Grade a learner's translation between English and French. Return a 0-2 score, a corrected version if needed, plain-English feedback, and up to 5 French lemmas the learner appears to be weak on.",
  input_schema: {
    type: "object" as const,
    properties: {
      score: {
        type: "integer",
        enum: [0, 1, 2],
        description:
          "2 = essentially correct (any difference is just stylistic). 1 = understandable but with grammar or vocabulary mistakes. 0 = wrong or unintelligible.",
      },
      corrected: {
        type: "string",
        description:
          "Cleaned-up French (or English) version of the learner's answer. Only fill in if score < 2.",
      },
      feedback: {
        type: "string",
        description:
          "1-2 sentences of plain-English coaching. If something specific is wrong, name it.",
      },
      miss_lemmas: {
        type: "array",
        items: { type: "string" },
        description:
          "Up to 5 French lemmas the learner likely needs more practice on. Empty if score is 2.",
        maxItems: 5,
      },
    },
    required: ["score", "feedback"],
  },
};

const GRADE_SYSTEM = `You are a French tutor grading a single translation by an A1-B1 English-speaking learner. Always call the grade_translation tool. Be lenient on word order and stylistic synonyms when meaning is preserved. Be strict on conjugation, gender agreement, and article choice. Feedback should be encouraging but specific.`;

export async function gradeTranslation(args: {
  direction: "fr-to-en" | "en-to-fr";
  prompt: string;
  reference: string;
  learner: string;
}): Promise<TranslationGrade> {
  const { direction, prompt, reference, learner } = args;
  const userMsg = `Direction: ${direction === "en-to-fr" ? "English → French" : "French → English"}
Source: "${prompt}"
Reference good answer: "${reference}"
Learner answer: "${learner}"

Grade via grade_translation.`;

  const response = await client().messages.create({
    model: "claude-haiku-4-5",
    max_tokens: 1024,
    system: GRADE_SYSTEM,
    tools: [GRADE_TOOL],
    tool_choice: { type: "tool", name: GRADE_TOOL.name },
    messages: [{ role: "user", content: userMsg }],
  });

  const toolUse = response.content.find((b) => b.type === "tool_use");
  if (!toolUse || toolUse.type !== "tool_use") {
    throw new Error(
      `Claude did not call grade tool. Stop reason: ${response.stop_reason}`,
    );
  }
  return toolUse.input as TranslationGrade;
}

import type { Unit } from "../types";

export const UNIT_CONDITIONNEL: Unit = {
  slug: "conditionnel",
  stage: 8,
  order: 33,
  icon: "🎩",
  title: "Conditionnel",
  tagline: "Je voudrais, je pourrais, je devrais — demandes polies.",
  lessons: [
    {
      slug: "conditionnel-main",
      title: "The conditional mood",
      estMinutes: 10,
      pages: [
        {
          type: "intro",
          heading: "The 'would' mood",
          body: [
            "The <strong>conditionnel</strong> expresses what <em>would</em> happen: <em>Je voudrais</em> (I would like), <em>Je pourrais</em> (I could), <em>Je devrais</em> (I should). It's essential for politeness and hypotheticals.",
            "Formation is easy: take the <strong>futur stem</strong> (the same irregular stems you learned for the futur) and add the <strong>imparfait endings</strong> (-ais, -ais, -ait, -ions, -iez, -aient).",
            "So: futur = je voudrai (I will want); conditionnel = je voudrais (I would like/want). The only spelling difference is the ending, but the meaning shifts completely.",
          ],
          keyPoint: "Conditionnel = futur stem + imparfait endings. je voudrais, tu voudrais, il voudrait…",
        },
        {
          type: "conjugation",
          heading: "Vouloir, pouvoir, devoir — conditionnel",
          verb: "vouloir / pouvoir / devoir",
          meaning: "to want / can / must (conditional)",
          tenses: [
            {
              name: "conditionnel — the three polite verbs",
              forms: [
                { person: "je voudrais", form: "I would like", en: "polite request" },
                { person: "je pourrais", form: "I could / I would be able to", en: "polite ability" },
                { person: "je devrais", form: "I should / I ought to", en: "soft obligation" },
                { person: "tu voudrais", form: "you would like", en: "" },
                { person: "il/elle voudrait", form: "he/she would like", en: "" },
                { person: "nous voudrions", form: "we would like", en: "" },
                { person: "vous voudriez", form: "you would like", en: "" },
                { person: "ils/elles voudraient", form: "they would like", en: "" },
              ],
            },
          ],
        },
        {
          type: "tip",
          heading: "Si clauses with the conditional",
          body: "For hypothetical 'if…then' statements, the structure is: <strong>si + imparfait, conditionnel</strong>. <em>Si j'avais le temps, je visiterais le musée</em> (If I had time, I would visit the museum). Note: the 'si' clause uses imparfait, the result clause uses conditionnel.",
          example: { fr: "Si j'étais riche, j'achèterais un appartement à Paris.", en: "If I were rich, I would buy an apartment in Paris." },
        },
        {
          type: "fillBlank",
          heading: "Conditional practice",
          items: [
            { template: "___ (vouloir, je) un café, s'il vous plaît.", answer: "Je voudrais", en: "I would like a coffee, please." },
            { template: "Tu ___ (pouvoir) m'aider?", answer: "pourrais", en: "Could you help me?" },
            { template: "Vous ___ (devoir) vous reposer.", answer: "devriez", en: "You should rest." },
            { template: "Si j'avais de l'argent, je ___ (voyager) en France.", answer: "voyagerais", en: "If I had money, I would travel to France." },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "en-to-fr",
          prompt: "I would like to visit Paris. Could you recommend a hotel?",
          reference: "Je voudrais visiter Paris. Pourriez-vous me recommander un hôtel?",
          hint: "je voudrais = I would like; pourriez-vous = could you (polite)",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "The conditionnel is formed from…", options: ["infinitive + present endings", "futur stem + imparfait endings", "imparfait stem + futur endings", "passé composé"], correct: 1 },
      { q: "'Je voudrais' means…", options: ["I want", "I would like", "I wanted", "I will want"], correct: 1 },
      { q: "'Je devrais' means…", options: ["I must", "I should / ought to", "I could", "I would like"], correct: 1 },
      { q: "In 'Si j'avais le temps, je visiterais…', the si-clause uses…", options: ["conditionnel", "futur", "imparfait", "présent"], correct: 2 },
      { q: "'Pourriez-vous m'aider?' is…", options: ["a command", "a polite conditional request", "a past statement", "a future plan"], correct: 1 },
      { q: "'Nous voudrions' is the … form of vouloir (conditional).", options: ["je", "tu", "nous", "ils"], correct: 2 },
    ],
  },
};

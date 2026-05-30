import type { Unit } from "../types";

export const UNIT_EXPRESSIONS: Unit = {
  slug: "expressions",
  stage: 7,
  order: 29,
  icon: "💬",
  title: "Idioms & gestures",
  tagline: "Tant pis, c'est la vie, avoir le cafard, faire la bise.",
  lessons: [
    {
      slug: "expressions-main",
      title: "French idioms & cultural gestures",
      estMinutes: 9,
      pages: [
        {
          type: "intro",
          heading: "Idioms make you sound natural",
          body: [
            "French is rich with idiomatic expressions. Using a few well-placed ones — <em>c'est la vie, tant pis, ça marche</em> — instantly makes your French feel more authentic.",
            "Many French idioms don't translate literally. <em>Avoir le cafard</em> (to have the cockroach) means 'to feel down/blue'. <em>Poser un lapin</em> (to put down a rabbit) means 'to stand someone up'. <em>Coûter les yeux de la tête</em> (to cost the eyes of the head) means 'to cost a fortune'.",
            "Gestures matter too: <strong>la bise</strong> (cheek kisses) is the standard greeting between friends — usually two kisses in Paris, but the number varies by region. A handshake is the norm in professional settings.",
          ],
        },
        {
          type: "vocab",
          heading: "Everyday expressions",
          items: [
            { fr: "Ça marche!", en: "That works! / OK!", note: "very common agreement" },
            { fr: "C'est la vie.", en: "That's life.", note: "resigned acceptance" },
            { fr: "Tant pis.", en: "Too bad / Never mind.", note: "shrugging off a setback" },
            { fr: "Tant mieux.", en: "So much the better.", note: "the positive counterpart" },
            { fr: "N'importe quoi!", en: "Nonsense! / Whatever!" },
            { fr: "Bof.", en: "Meh. (indifference)", note: "very French shrug-word" },
            { fr: "Ça y est!", en: "That's it! / Done!" },
            { fr: "Au pire", en: "At worst / worst case" },
            { fr: "Du coup", en: "So / as a result", note: "ubiquitous filler in spoken French" },
          ],
        },
        {
          type: "vocab",
          heading: "Colorful idioms",
          items: [
            { fr: "avoir le cafard", en: "to feel down / blue", note: "lit. 'to have the cockroach'" },
            { fr: "poser un lapin (à quelqu'un)", en: "to stand someone up", note: "lit. 'to put down a rabbit'" },
            { fr: "coûter les yeux de la tête", en: "to cost a fortune", note: "lit. 'cost the eyes of the head'" },
            { fr: "avoir un coup de foudre", en: "to fall in love at first sight", note: "lit. 'a strike of lightning'" },
            { fr: "faire la grasse matinée", en: "to sleep in / have a lie-in", note: "lit. 'do the fat morning'" },
            { fr: "mettre son grain de sel", en: "to put in one's two cents", note: "lit. 'add one's grain of salt'" },
            { fr: "faire la bise", en: "to greet with cheek kisses" },
            { fr: "ras-le-bol", en: "fed up / had enough", note: "j'en ai ras-le-bol = I'm fed up" },
          ],
        },
        {
          type: "multipleChoice",
          heading: "Idiom check",
          questions: [
            {
              q: "'Avoir le cafard' means…",
              options: ["To have a cockroach problem", "To feel down/blue", "To be afraid", "To be hungry"],
              correct: 1,
              fb: "Idiomatically, 'avoir le cafard' = to feel down/depressed. Nothing to do with actual cockroaches.",
            },
            {
              q: "'Poser un lapin à quelqu'un' means…",
              options: ["To give someone a rabbit", "To stand someone up", "To trick someone", "To meet someone"],
              correct: 1,
              fb: "'Poser un lapin' = to stand someone up (fail to show for a date/meeting).",
            },
            {
              q: "'Ça marche!' in conversation means…",
              options: ["It's walking", "OK! / That works!", "Let's go for a walk", "It's broken"],
              correct: 1,
              fb: "'Ça marche' literally is 'it walks', but idiomatically it means 'OK / sounds good / that works'.",
            },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "fr-to-en",
          prompt: "Tant pis, c'est la vie. Du coup, on fait quoi maintenant?",
          reference: "Too bad, that's life. So, what do we do now?",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "'C'est la vie' expresses…", options: ["Excitement", "Resigned acceptance ('that's life')", "Anger", "A question"], correct: 1 },
      { q: "'Faire la bise' is…", options: ["To cook", "To greet with cheek kisses", "To say goodbye formally", "To shake hands"], correct: 1 },
      { q: "'Coûter les yeux de la tête' means…", options: ["To be painful", "To cost a fortune", "To be confusing", "To look closely"], correct: 1 },
      { q: "'Du coup' is used as…", options: ["a greeting", "a filler meaning 'so / as a result'", "an insult", "a number"], correct: 1 },
      { q: "'Tant mieux' means…", options: ["Too bad", "So much the better", "Never mind", "Maybe"], correct: 1 },
      { q: "'Un coup de foudre' is…", options: ["A thunderstorm warning", "Love at first sight", "A sudden illness", "A loud noise"], correct: 1 },
    ],
  },
};

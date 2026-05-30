import type { Unit } from "../types";

export const UNIT_PASSE_AVOIR: Unit = {
  slug: "passe-avoir",
  stage: 5,
  order: 20,
  icon: "⏪",
  title: "Passé composé (avoir)",
  tagline: "Hier j'ai mangé… — the workhorse past tense.",
  lessons: [
    {
      slug: "passe-avoir-main",
      title: "The passé composé with avoir",
      estMinutes: 11,
      pages: [
        {
          type: "intro",
          heading: "The main past tense in spoken French",
          body: [
            "The <strong>passé composé</strong> is the go-to past tense in spoken and informal French. It describes completed past actions: things that happened once, at a specific time, with a clear beginning and end.",
            "Formation: <strong>avoir</strong> (present) + <strong>past participle</strong>. For -er verbs, the past participle ends in <strong>-é</strong>: parler → parlé. For -ir verbs: finir → fini. For -re verbs: attendre → attendu.",
            "Many common verbs have irregular past participles you must memorize: faire → <strong>fait</strong>, avoir → <strong>eu</strong>, être → <strong>été</strong>, boire → <strong>bu</strong>, voir → <strong>vu</strong>, vouloir → <strong>voulu</strong>.",
          ],
          keyPoint: "Passé composé = avoir (present) + past participle. -er verbs → -é. -ir → -i. -re → -u. Many irregulars.",
        },
        {
          type: "vocab",
          heading: "Past participle patterns",
          items: [
            { fr: "manger → mangé", en: "to eat → eaten", note: "-er → -é" },
            { fr: "parler → parlé", en: "to speak → spoken" },
            { fr: "finir → fini", en: "to finish → finished", note: "-ir → -i" },
            { fr: "choisir → choisi", en: "to choose → chosen" },
            { fr: "attendre → attendu", en: "to wait → waited", note: "-re → -u" },
            { fr: "faire → fait", en: "to do/make → done", note: "irregular" },
            { fr: "voir → vu", en: "to see → seen", note: "irregular" },
            { fr: "boire → bu", en: "to drink → drunk", note: "irregular" },
            { fr: "prendre → pris", en: "to take → taken", note: "irregular" },
            { fr: "écrire → écrit", en: "to write → written", note: "irregular" },
          ],
        },
        {
          type: "conjugation",
          heading: "Passé composé — manger (to eat)",
          verb: "manger",
          meaning: "to eat (passé composé)",
          tenses: [
            {
              name: "passé composé",
              forms: [
                { person: "j'", form: "ai mangé", en: "I ate / I have eaten" },
                { person: "tu", form: "as mangé", en: "you ate" },
                { person: "il/elle", form: "a mangé", en: "he/she ate" },
                { person: "nous", form: "avons mangé", en: "we ate" },
                { person: "vous", form: "avez mangé", en: "you ate" },
                { person: "ils/elles", form: "ont mangé", en: "they ate" },
              ],
            },
          ],
        },
        {
          type: "tip",
          heading: "Negation in passé composé",
          body: "The negative wraps around the auxiliary: <em>je n'ai pas mangé</em> (I didn't eat). The <em>ne…pas</em> always goes around avoir/être, never around the past participle.",
          example: { fr: "Je n'ai pas vu ce film. Il n'a rien dit.", en: "I didn't see that film. He said nothing." },
        },
        {
          type: "fillBlank",
          heading: "Conjugate in passé composé",
          items: [
            { template: "Hier, nous ___ (manger) une pizza.", answer: "avons mangé", en: "Yesterday we ate a pizza." },
            { template: "Tu ___ (voir) ce film?", answer: "as vu", en: "Did you see that film?" },
            { template: "Elle ___ (prendre) le métro.", answer: "a pris", en: "She took the metro." },
            { template: "Ils ___ (boire) du vin rouge.", answer: "ont bu", en: "They drank red wine." },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "en-to-fr",
          prompt: "Yesterday I ate a croissant and drank a coffee. It was delicious.",
          reference: "Hier j'ai mangé un croissant et j'ai bu un café. C'était délicieux.",
          hint: "c'était = it was (imparfait — the right form for descriptions in the past)",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "The passé composé of 'faire' is…", options: ["j'ai fait", "j'ai faisé", "j'ai faisait", "j'ai fais"], correct: 0 },
      { q: "'J'ai vu' means…", options: ["I see", "I saw / I have seen", "I will see", "I was seeing"], correct: 1 },
      { q: "Where does 'ne…pas' go in the passé composé?", options: ["Around the past participle", "Around the auxiliary verb (avoir)", "Before je", "After the past participle"], correct: 1 },
      { q: "Past participle of 'prendre' is…", options: ["prendu", "prendé", "pris", "prendit"], correct: 2 },
      { q: "Passé composé describes…", options: ["Ongoing past states", "Completed actions at a specific time", "Habitual past actions", "Future plans"], correct: 1 },
      { q: "'Nous avons attendu le bus' means…", options: ["We are waiting for the bus", "We waited for the bus", "We will wait for the bus", "We used to wait for the bus"], correct: 1 },
      { q: "Past participle of 'boire' is…", options: ["bué", "bu", "bui", "buvé"], correct: 1 },
      { q: "How do you say 'She didn't eat'?", options: ["Elle n'a pas mangé.", "Elle pas a mangé.", "Elle a pas mangé.", "Elle a n'pas mangé."], correct: 0 },
    ],
  },
};

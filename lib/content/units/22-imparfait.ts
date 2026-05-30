import type { Unit } from "../types";

export const UNIT_IMPARFAIT: Unit = {
  slug: "imparfait",
  stage: 5,
  order: 22,
  icon: "🌅",
  title: "Imparfait",
  tagline: "Quand j'étais à Paris… — habitual past.",
  lessons: [
    {
      slug: "imparfait-main",
      title: "The imparfait — describing the past",
      estMinutes: 10,
      pages: [
        {
          type: "intro",
          heading: "When to use imparfait vs passé composé",
          body: [
            "The <strong>imparfait</strong> describes ongoing states, habitual actions, and background context in the past. The <strong>passé composé</strong> describes specific completed events. They work together in narration.",
            "Imparfait = <em>was doing / used to do / would do (habitually)</em>. Passé composé = <em>did / happened</em>.",
            "Example: <em>Il faisait beau (imparfait — ongoing state) quand je suis sorti (passé composé — specific action)</em> = It was nice weather when I went out.",
          ],
          keyPoint: "Imparfait: background, states, habits. Passé composé: specific events. They contrast within the same sentence.",
        },
        {
          type: "intro",
          heading: "Forming the imparfait",
          body: [
            "Take the <em>nous</em> form of the present tense, drop -<em>ons</em>, then add endings: <strong>-ais, -ais, -ait, -ions, -iez, -aient</strong>.",
            "Exception: être → <em>ét-</em> + endings (j'étais, tu étais, etc.).",
            "The -ais/-ait/-aient endings all sound the same — just like English 'ay'. The only audible difference is in nous (-ions) and vous (-iez).",
          ],
          keyPoint: "Imparfait stem = nous form minus -ons. Endings: -ais, -ais, -ait, -ions, -iez, -aient.",
        },
        {
          type: "conjugation",
          heading: "Parler & être — imparfait",
          verb: "parler / être",
          meaning: "to speak / to be",
          tenses: [
            {
              name: "imparfait — parler",
              forms: [
                { person: "je", form: "parlais", en: "I was speaking / I used to speak" },
                { person: "tu", form: "parlais", en: "you were speaking" },
                { person: "il/elle", form: "parlait", en: "he/she was speaking" },
                { person: "nous", form: "parlions", en: "we were speaking" },
                { person: "vous", form: "parliez", en: "you were speaking" },
                { person: "ils/elles", form: "parlaient", en: "they were speaking" },
              ],
            },
            {
              name: "imparfait — être",
              forms: [
                { person: "je", form: "étais", en: "I was" },
                { person: "tu", form: "étais", en: "you were" },
                { person: "il/elle", form: "était", en: "he/she was" },
                { person: "nous", form: "étions", en: "we were" },
                { person: "vous", form: "étiez", en: "you were" },
                { person: "ils/elles", form: "étaient", en: "they were" },
              ],
            },
          ],
        },
        {
          type: "fillBlank",
          heading: "Imparfait or passé composé?",
          items: [
            { template: "Quand j'___ (être) enfant, j'___ (habiter) à Lyon.", answer: "étais", en: "When I was a child, I lived in Lyon.", options: ["étais", "suis", "fus", "ai été"] },
            { template: "Il ___ (faire) chaud quand nous ___ (arriver).", answer: "faisait", en: "It was hot when we arrived.", options: ["faisait", "a fait", "ferait", "fait"] },
            { template: "Tous les soirs, elle ___ (lire) avant de dormir.", answer: "lisait", en: "Every evening she used to read before sleeping.", options: ["a lu", "lisait", "lirait", "lit"] },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "en-to-fr",
          prompt: "When I was in Paris, I used to drink a coffee every morning at the same café.",
          reference: "Quand j'étais à Paris, je buvais un café tous les matins au même café.",
          hint: "buvais = was drinking/used to drink (imparfait of boire); tous les matins = every morning",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "Imparfait is used for…", options: ["Specific completed events", "Ongoing states and habitual actions in the past", "Future actions", "Commands"], correct: 1 },
      { q: "The imparfait stem comes from…", options: ["The infinitive minus -er", "The nous present minus -ons", "The passé composé", "The future tense"], correct: 1 },
      { q: "'Il faisait beau' is imparfait because…", options: ["It's a specific event", "It describes an ongoing background state", "It uses avoir", "It's irregular"], correct: 1 },
      { q: "The imparfait of être for 'nous' is…", options: ["nous sommes", "nous fûmes", "nous étions", "nous serons"], correct: 2 },
      { q: "'Je parlais' means…", options: ["I speak", "I spoke (once)", "I was speaking / I used to speak", "I will speak"], correct: 2 },
      { q: "Which sentence uses imparfait correctly?", options: ["Hier, il mangeait une pomme.", "Tous les jours, il a mangé une pomme.", "Tous les jours, il mangeait une pomme.", "Il mange une pomme hier."], correct: 2 },
    ],
  },
};

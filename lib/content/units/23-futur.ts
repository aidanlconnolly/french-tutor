import type { Unit } from "../types";

export const UNIT_FUTUR: Unit = {
  slug: "futur",
  stage: 5,
  order: 23,
  icon: "⏩",
  title: "Futur simple",
  tagline: "Demain je verrai — and futur antérieur.",
  lessons: [
    {
      slug: "futur-main",
      title: "The futur simple",
      estMinutes: 9,
      pages: [
        {
          type: "intro",
          heading: "Two ways to talk about the future",
          body: [
            "<strong>Futur proche</strong> (near future): aller + infinitive. <em>Je vais manger.</em> Use this for imminent actions and plans.",
            "<strong>Futur simple</strong>: infinitive + endings (-ai, -as, -a, -ons, -ez, -ont). Use this for more distant future, predictions, and conditional after 'si' clauses.",
            "The endings are the same for all verbs — just add them to the infinitive (drop the final -e for -re verbs first). Many common verbs have irregular stems.",
          ],
          keyPoint: "Futur proche = aller + infinitive. Futur simple = infinitive + -ai/-as/-a/-ons/-ez/-ont. Many irregular stems.",
        },
        {
          type: "conjugation",
          heading: "Parler — futur simple",
          verb: "parler",
          meaning: "to speak (futur simple)",
          tenses: [
            {
              name: "futur simple",
              forms: [
                { person: "je", form: "parlerai", en: "I will speak" },
                { person: "tu", form: "parleras", en: "you will speak" },
                { person: "il/elle", form: "parlera", en: "he/she will speak" },
                { person: "nous", form: "parlerons", en: "we will speak" },
                { person: "vous", form: "parlerez", en: "you will speak" },
                { person: "ils/elles", form: "parleront", en: "they will speak" },
              ],
            },
          ],
        },
        {
          type: "vocab",
          heading: "Irregular futur stems",
          intro: "These high-frequency verbs have irregular stems — memorize them.",
          items: [
            { fr: "être → ser-", en: "to be: je serai", note: "je serai, tu seras…" },
            { fr: "avoir → aur-", en: "to have: j'aurai" },
            { fr: "aller → ir-", en: "to go: j'irai" },
            { fr: "faire → fer-", en: "to do: je ferai" },
            { fr: "venir → viendr-", en: "to come: je viendrai" },
            { fr: "pouvoir → pourr-", en: "can: je pourrai" },
            { fr: "vouloir → voudr-", en: "to want: je voudrai" },
            { fr: "devoir → devr-", en: "must: je devrai" },
            { fr: "savoir → saur-", en: "to know: je saurai" },
            { fr: "voir → verr-", en: "to see: je verrai" },
          ],
        },
        {
          type: "tip",
          heading: "Si clauses with futur simple",
          body: "In 'if…then' sentences, the 'if' clause uses the present tense and the main clause uses the futur simple: <em>Si tu viens, je serai content.</em> Never use the futur after 'si' in these conditional sentences.",
          example: { fr: "Si tu as le temps, tu visiteras le Louvre.", en: "If you have time, you'll visit the Louvre." },
        },
        {
          type: "fillBlank",
          heading: "Futur simple practice",
          items: [
            { template: "Demain, nous ___ (aller) à Versailles.", answer: "irons", en: "Tomorrow we will go to Versailles." },
            { template: "Il ___ (faire) beau ce week-end.", answer: "fera", en: "The weather will be nice this weekend." },
            { template: "Si tu es fatigué, tu ___ (dormir) tôt.", answer: "dormiras", en: "If you're tired, you'll sleep early." },
            { template: "Je ___ (voir) mes amis samedi.", answer: "verrai", en: "I will see my friends on Saturday." },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "en-to-fr",
          prompt: "Next week I will be in Paris. I'll visit the Eiffel Tower.",
          reference: "La semaine prochaine je serai à Paris. Je visiterai la Tour Eiffel.",
          hint: "la semaine prochaine = next week; visiterai = will visit",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "Futur proche uses…", options: ["aller + infinitive", "être + past participle", "avoir + infinitive", "infinitive + endings"], correct: 0 },
      { q: "Irregular futur stem of 'être' is…", options: ["êtr-", "ét-", "ser-", "est-"], correct: 2 },
      { q: "In 'Si tu viens, je serai content', why is 'serai' in futur simple?", options: ["It's random", "Main clause after si takes futur", "Si requires futur", "Serai is always used after si"], correct: 1 },
      { q: "'J'irai' means…", options: ["I go", "I went", "I will go", "I used to go"], correct: 2 },
      { q: "Futur simple of 'voir' for 'je' is…", options: ["je voirai", "je verrai", "je vois", "j'ai vu"], correct: 1 },
      { q: "'Futur proche' is best for…", options: ["Distant future predictions", "Imminent plans and near future", "Conditions", "Habitual future"], correct: 1 },
    ],
  },
};

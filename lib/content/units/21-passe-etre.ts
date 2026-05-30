import type { Unit } from "../types";

export const UNIT_PASSE_ETRE: Unit = {
  slug: "passe-etre",
  stage: 5,
  order: 21,
  icon: "🏃",
  title: "Passé composé (être)",
  tagline: "Je suis allé/e — motion verbs, agreement.",
  lessons: [
    {
      slug: "passe-etre-main",
      title: "Passé composé with être",
      estMinutes: 10,
      pages: [
        {
          type: "intro",
          heading: "Certain verbs take être, not avoir",
          body: [
            "Most verbs form the passé composé with avoir. But a specific group use <strong>être</strong> as the auxiliary. The past participle then <strong>agrees in gender and number</strong> with the subject.",
            "The most common être verbs are motion/state verbs — the mnemonic <strong>Dr. & Mrs. Vandertramp</strong> helps: <strong>D</strong>evenir, <strong>R</strong>evenir, <strong>M</strong>onter, <strong>R</strong>ester, <strong>S</strong>ortir, <strong>V</strong>enir, <strong>A</strong>ller, <strong>N</strong>aître, <strong>D</strong>escendre, <strong>E</strong>ntrer, <strong>R</strong>etourner, <strong>T</strong>omber, <strong>R</strong>entrer, <strong>A</strong>rriver, <strong>M</strong>ourir, <strong>P</strong>artir.",
            "Also: all reflexive verbs (se lever, se coucher, s'habiller) use être.",
          ],
          keyPoint: "Être verbs: Dr. & Mrs. Vandertramp + all reflexives. Past participle agrees: je suis allé (m) / allée (f) / allés (m pl) / allées (f pl).",
        },
        {
          type: "conjugation",
          heading: "Aller — to go (passé composé)",
          verb: "aller",
          meaning: "to go (passé composé)",
          tenses: [
            {
              name: "passé composé",
              forms: [
                { person: "je (m)", form: "suis allé", en: "I went (male speaker)" },
                { person: "je (f)", form: "suis allée", en: "I went (female speaker)" },
                { person: "tu (m)", form: "es allé", en: "you went" },
                { person: "il", form: "est allé", en: "he went" },
                { person: "elle", form: "est allée", en: "she went" },
                { person: "nous (m/f)", form: "sommes allés/allées", en: "we went" },
                { person: "vous", form: "êtes allé(s/e/es)", en: "you went" },
                { person: "ils", form: "sont allés", en: "they went (m)" },
                { person: "elles", form: "sont allées", en: "they went (f)" },
              ],
            },
          ],
        },
        {
          type: "vocab",
          heading: "Common être verbs with participles",
          items: [
            { fr: "aller → allé/e", en: "to go → gone" },
            { fr: "venir → venu/e", en: "to come → came" },
            { fr: "partir → parti/e", en: "to leave → left" },
            { fr: "arriver → arrivé/e", en: "to arrive → arrived" },
            { fr: "sortir → sorti/e", en: "to go out → went out" },
            { fr: "entrer → entré/e", en: "to enter → entered" },
            { fr: "monter → monté/e", en: "to go up → went up" },
            { fr: "descendre → descendu/e", en: "to go down → came down" },
            { fr: "naître → né/e", en: "to be born → was born" },
            { fr: "mourir → mort/e", en: "to die → died" },
            { fr: "tomber → tombé/e", en: "to fall → fell" },
            { fr: "rester → resté/e", en: "to stay → stayed" },
          ],
        },
        {
          type: "fillBlank",
          heading: "Fill in the passé composé (être verbs)",
          items: [
            { template: "Elle ___ (aller) à Paris.", answer: "est allée", en: "She went to Paris.", options: ["a allé", "est allée", "est allé", "a été"] },
            { template: "Ils ___ (partir) tôt.", answer: "sont partis", en: "They left early.", options: ["ont parti", "sont parti", "sont partis", "ont partis"] },
            { template: "Je (f) ___ (arriver) à midi.", answer: "suis arrivée", en: "I arrived at noon.", options: ["suis arrivé", "ai arrivée", "suis arrivée", "suis arriver"] },
            { template: "Nous ___ (rester) trois jours.", answer: "sommes restés", en: "We stayed three days.", options: ["avons resté", "sommes restés", "sommes resté", "avons restés"] },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "en-to-fr",
          prompt: "She went to the Louvre yesterday and came back very happy.",
          reference: "Elle est allée au Louvre hier et elle est revenue très contente.",
          hint: "revenue = came back (être verb, feminine agreement); contente = happy (f)",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "Which verbs use être in passé composé?", options: ["All verbs", "Motion/state verbs (Dr. Vandertramp) + reflexives", "Only irregular verbs", "Only transitive verbs"], correct: 1 },
      { q: "Past participle of 'venir' is…", options: ["venu", "veniré", "veni", "vendu"], correct: 0 },
      { q: "'Elle est partie' means…", options: ["She is a part of it", "She left", "She arrived", "She stayed"], correct: 1 },
      { q: "Why does the past participle agree with the subject in être verbs?", options: ["It's random", "Être verbs are all transitive", "The être auxiliary requires agreement with the subject", "It only happens sometimes"], correct: 2 },
      { q: "'Naître' in passé composé: 'il __'", options: ["a né", "est né", "a naît", "était né"], correct: 1 },
      { q: "All reflexive verbs (se lever, s'habiller) use…", options: ["avoir", "être", "it depends", "aller"], correct: 1 },
    ],
  },
};

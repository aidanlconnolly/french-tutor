import type { Unit } from "../types";

export const UNIT_SUBJONCTIF: Unit = {
  slug: "subjonctif",
  stage: 8,
  order: 34,
  icon: "🤔",
  title: "Subjonctif intro",
  tagline: "Je veux que, il faut que — verbes courants.",
  lessons: [
    {
      slug: "subjonctif-main",
      title: "The subjunctive mood — first steps",
      estMinutes: 11,
      pages: [
        {
          type: "intro",
          heading: "The subjunctive: emotion, necessity, doubt, desire",
          body: [
            "The <strong>subjonctif</strong> appears after expressions of necessity, emotion, doubt, will, and desire — usually triggered by <em>que</em>. It's not a tense but a mood; the action is viewed as subjective, hypothetical, or desired rather than factual.",
            "Common triggers: <em>il faut que</em> (it's necessary that), <em>je veux que</em> (I want that), <em>je suis content que</em> (I'm happy that), <em>il est important que</em> (it's important that), <em>bien que</em> (although), <em>pour que</em> (so that).",
            "Formation for regular verbs: take the <em>ils</em> form of the present, drop -<em>ent</em>, add subjunctive endings <strong>-e, -es, -e, -ions, -iez, -ent</strong>. The je/tu/il/ils forms often sound like the present, but nous/vous resemble the imparfait.",
          ],
          keyPoint: "Subjonctif after que + necessity/emotion/desire/doubt. Endings: -e, -es, -e, -ions, -iez, -ent.",
        },
        {
          type: "conjugation",
          heading: "Parler & irregulars — subjonctif présent",
          verb: "parler / être / avoir / faire / aller",
          meaning: "subjunctive forms",
          tenses: [
            {
              name: "subjonctif — parler (regular)",
              forms: [
                { person: "que je", form: "parle", en: "that I speak" },
                { person: "que tu", form: "parles", en: "that you speak" },
                { person: "qu'il/elle", form: "parle", en: "that he/she speaks" },
                { person: "que nous", form: "parlions", en: "that we speak" },
                { person: "que vous", form: "parliez", en: "that you speak" },
                { person: "qu'ils/elles", form: "parlent", en: "that they speak" },
              ],
            },
            {
              name: "key irregulars (je form)",
              forms: [
                { person: "être", form: "que je sois", en: "that I be" },
                { person: "avoir", form: "que j'aie", en: "that I have" },
                { person: "faire", form: "que je fasse", en: "that I do" },
                { person: "aller", form: "que j'aille", en: "that I go" },
                { person: "pouvoir", form: "que je puisse", en: "that I can" },
                { person: "savoir", form: "que je sache", en: "that I know" },
              ],
            },
          ],
        },
        {
          type: "tip",
          heading: "Il faut que — the most common trigger",
          body: "<em>Il faut que</em> (it's necessary that / one must) is the gateway to the subjunctive for most learners. <em>Il faut que je parte</em> (I must leave). <em>Il faut que tu sois à l'heure</em> (You must be on time). You'll hear this constantly.",
          example: { fr: "Il faut que tu fasses tes devoirs avant de sortir.", en: "You have to do your homework before going out." },
        },
        {
          type: "fillBlank",
          heading: "Subjunctive practice",
          items: [
            { template: "Il faut que je ___ (partir) maintenant.", answer: "parte", en: "I have to leave now." },
            { template: "Je veux que tu ___ (être) heureux.", answer: "sois", en: "I want you to be happy." },
            { template: "Il est important que nous ___ (faire) attention.", answer: "fassions", en: "It's important that we pay attention." },
            { template: "Je suis content que vous ___ (venir).", answer: "veniez", en: "I'm happy that you're coming." },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "en-to-fr",
          prompt: "I have to leave. It's important that you are on time.",
          reference: "Il faut que je parte. Il est important que tu sois à l'heure.",
          hint: "que je parte = subjunctive of partir; que tu sois = subjunctive of être",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "The subjunctive is triggered by expressions of…", options: ["fact and certainty", "necessity, emotion, doubt, desire", "the past", "the future only"], correct: 1 },
      { q: "'Il faut que' is followed by…", options: ["the indicative", "the subjunctive", "the infinitive", "the conditional"], correct: 1 },
      { q: "The subjunctive of 'être' for 'je' is…", options: ["que je suis", "que je sois", "que je serai", "que j'étais"], correct: 1 },
      { q: "Regular subjunctive endings are…", options: ["-e, -es, -e, -ions, -iez, -ent", "-ai, -as, -a, -ons, -ez, -ont", "-s, -s, -t, -ons, -ez, -ent", "-ais, -ais, -ait, -ions, -iez, -aient"], correct: 0 },
      { q: "'Je veux que tu viennes' uses the subjunctive because…", options: ["it's in the future", "'vouloir que' expresses desire (a trigger)", "it's a question", "venir is irregular"], correct: 1 },
      { q: "The subjunctive of 'avoir' for 'je' is…", options: ["que j'ai", "que j'aie", "que j'avais", "que j'aurai"], correct: 1 },
    ],
  },
};

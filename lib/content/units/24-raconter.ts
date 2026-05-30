import type { Unit } from "../types";

export const UNIT_RACONTER: Unit = {
  slug: "raconter",
  stage: 5,
  order: 24,
  icon: "📖",
  title: "Narrating a trip",
  tagline: "Combine tenses to tell your Paris story.",
  lessons: [
    {
      slug: "raconter-main",
      title: "Putting the past tenses together",
      estMinutes: 10,
      pages: [
        {
          type: "intro",
          heading: "Imparfait vs passé composé — the storyteller's choice",
          body: [
            "Real narration combines both tenses. The imparfait sets the scene, describes weather, background, and states. The passé composé moves the story forward with specific events.",
            "Think of a film: the imparfait is the ambient soundtrack and set design; the passé composé is each plot event.",
            "Common discourse markers for narration: <em>d'abord</em> (first), <em>puis / ensuite</em> (then), <em>soudain / tout à coup</em> (suddenly), <em>enfin</em> (finally), <em>après ça</em> (after that).",
          ],
          keyPoint: "Imparfait = background/scene/state. Passé composé = event/action. Mix freely in the same paragraph.",
        },
        {
          type: "vocab",
          heading: "Narrative discourse markers",
          items: [
            { fr: "d'abord", en: "first" },
            { fr: "puis / ensuite", en: "then / next" },
            { fr: "soudain / tout à coup", en: "suddenly" },
            { fr: "à ce moment-là", en: "at that moment" },
            { fr: "après (ça)", en: "after (that)" },
            { fr: "enfin", en: "finally" },
            { fr: "le lendemain", en: "the next day" },
            { fr: "la veille", en: "the day before" },
            { fr: "ce matin-là / ce soir-là", en: "that morning / that evening" },
          ],
        },
        {
          type: "dialogue",
          heading: "A story about Paris",
          setup: "Telling a friend about your trip.",
          lines: [
            { speaker: "You", fr: "Il faisait beau ce matin-là. Je suis sorti tôt.", en: "The weather was nice that morning. I went out early." },
            { speaker: "You", fr: "J'ai marché jusqu'à la Seine. C'était magnifique.", en: "I walked to the Seine. It was magnificent." },
            { speaker: "You", fr: "Soudain, j'ai vu une marchande de fleurs.", en: "Suddenly I saw a flower seller." },
            { speaker: "You", fr: "J'ai acheté des roses pour ma femme.", en: "I bought roses for my wife." },
            { speaker: "Friend", fr: "C'est romantique! Et ensuite?", en: "How romantic! And then?" },
            { speaker: "You", fr: "Ensuite on a déjeuné dans une petite brasserie. On a bu un verre de bordeaux.", en: "Then we had lunch in a small brasserie. We drank a glass of Bordeaux." },
          ],
        },
        {
          type: "fillBlank",
          heading: "Imparfait or passé composé?",
          intro: "Choose the correct form for each blank.",
          items: [
            { template: "Il ___ (pleuvoir) quand je ___ (arriver).", answer: "pleuvait", en: "It was raining when I arrived.", options: ["a plu", "pleuvait", "pleuvra", "pleurait"] },
            { template: "Elle ___ (être) fatiguée, donc elle ___ (rester) à l'hôtel.", answer: "était", en: "She was tired, so she stayed at the hotel.", options: ["a été", "était", "est", "sera"] },
            { template: "Tous les jours, nous ___ (prendre) le métro.", answer: "prenions", en: "Every day, we took the metro.", options: ["avons pris", "prenions", "prendrons", "pris"] },
          ],
        },
        {
          type: "translate",
          heading: "Narrate a moment",
          direction: "en-to-fr",
          prompt: "It was raining. I was walking along the Seine when suddenly I saw the Eiffel Tower.",
          reference: "Il pleuvait. Je marchais le long de la Seine quand soudain j'ai vu la Tour Eiffel.",
          hint: "pleuvait = was raining (imparfait); marchais = was walking (imparfait); j'ai vu = I saw (passé composé)",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "Imparfait is used for…", options: ["Specific sudden events", "Background states and descriptions", "Future plans", "Questions"], correct: 1 },
      { q: "'Tout à coup' means…", options: ["all together", "suddenly", "after that", "the next day"], correct: 1 },
      { q: "In 'Il pleuvait quand je suis arrivé', which is the background?", options: ["Je suis arrivé", "Il pleuvait", "Both are events", "Neither"], correct: 1 },
      { q: "'Le lendemain' means…", options: ["yesterday", "the day before", "the next day", "that evening"], correct: 2 },
      { q: "Which tense tells us a habitual past action?", options: ["Passé composé", "Futur simple", "Imparfait", "Présent"], correct: 2 },
    ],
  },
};

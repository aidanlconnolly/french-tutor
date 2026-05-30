import type { Unit } from "../types";

export const UNIT_CONNECTEURS: Unit = {
  slug: "connecteurs",
  stage: 2,
  order: 9,
  icon: "🔗",
  title: "Connecting words",
  tagline: "Et, mais, parce que, puis, donc, quand même.",
  lessons: [
    {
      slug: "connecteurs-main",
      title: "Linking ideas together",
      estMinutes: 8,
      pages: [
        {
          type: "intro",
          heading: "Connectors make you sound fluent",
          body: [
            "Short sentences work, but connectors string them into natural speech. Even with limited vocabulary, linking words with <em>mais, donc, parce que</em> makes you sound far more natural.",
            "French connectors fall into groups: <strong>addition</strong> (et, aussi, de plus), <strong>contrast</strong> (mais, cependant, pourtant, quand même), <strong>cause</strong> (parce que, car, puisque), <strong>consequence</strong> (donc, alors, c'est pourquoi), and <strong>sequence</strong> (d'abord, puis, ensuite, enfin).",
          ],
        },
        {
          type: "vocab",
          heading: "Essential connectors",
          items: [
            { fr: "et", en: "and" },
            { fr: "mais", en: "but", note: "Et alors? / Mais non!" },
            { fr: "parce que / car", en: "because", note: "parce que (spoken); car (formal/written)" },
            { fr: "donc / alors", en: "so / therefore", note: "donc is slightly more formal" },
            { fr: "pourtant / quand même", en: "however / even so / all the same", note: "quand même is very versatile" },
            { fr: "d'abord", en: "first of all" },
            { fr: "puis / ensuite", en: "then / next", note: "puis is slightly more literary" },
            { fr: "enfin", en: "finally / at last", note: "also used as 'well…' filler" },
            { fr: "aussi", en: "also / too", note: "at end of clause: moi aussi (me too)" },
            { fr: "par contre", en: "on the other hand", note: "more French than 'cependant' in speech" },
          ],
        },
        {
          type: "orderWords",
          heading: "Link the sentences",
          intro: "Put the connecting word in the right place.",
          items: [
            { tokens: ["J'aime", "Paris,", "mais", "je", "préfère", "Lyon."], en: "I love Paris, but I prefer Lyon." },
            { tokens: ["Je", "suis", "fatigué", "parce", "que", "j'ai", "travaillé", "toute", "la", "nuit."], en: "I'm tired because I worked all night." },
            { tokens: ["D'abord,", "on", "prend", "le", "métro,", "puis", "on", "marche."], en: "First, we take the metro, then we walk." },
            { tokens: ["Il", "fait", "froid,", "donc", "je", "prends", "mon", "manteau."], en: "It's cold, so I'm taking my coat." },
          ],
        },
        {
          type: "fillBlank",
          heading: "Complete with a connector",
          items: [
            { template: "Il pleut, ___ je reste à la maison. (so)", answer: "donc", en: "It's raining, so I stay home.", options: ["mais", "donc", "parce que", "puis"] },
            { template: "Je voudrais un café, ___ un croissant. (and)", answer: "et", en: "I'd like a coffee, and a croissant.", options: ["et", "mais", "donc", "car"] },
            { template: "C'est cher, ___ c'est très bon. (but)", answer: "mais", en: "It's expensive, but it's very good.", options: ["et", "mais", "parce que", "alors"] },
            { template: "___ je cherche mon passeport, ___ je pars. (first... then)", answer: "D'abord", en: "First I look for my passport, then I leave.", options: ["D'abord", "Enfin", "Donc", "Car"] },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "en-to-fr",
          prompt: "I like French but I find it difficult. However, I practice every day.",
          reference: "J'aime le français mais je le trouve difficile. Quand même, je pratique tous les jours.",
          hint: "quand même = however/all the same; tous les jours = every day",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "'Quand même' is closest to…", options: ["because", "therefore", "all the same / even so", "first of all"], correct: 2 },
      { q: "'D'abord… puis… enfin' describes…", options: ["Contrast", "A sequence of events", "Cause and effect", "Addition"], correct: 1 },
      { q: "'Parce que' and 'car' both mean…", options: ["so", "but", "because", "and"], correct: 2 },
      { q: "'Par contre' is closest to…", options: ["on the other hand", "on the contrary", "both a and b", "because of that"], correct: 2 },
      { q: "'Donc' most closely translates as…", options: ["but", "so / therefore", "because", "then"], correct: 1 },
      { q: "'Aussi' at the end of a clause means…", options: ["also / too", "moreover", "therefore", "so"], correct: 0 },
    ],
  },
};

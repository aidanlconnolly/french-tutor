import type { Unit } from "../types";

export const UNIT_MARCHE: Unit = {
  slug: "marche",
  stage: 6,
  order: 26,
  icon: "🥕",
  title: "Market / supermarché",
  tagline: "Grammes, kilos, j'en prends deux, au marché.",
  lessons: [
    {
      slug: "marche-main",
      title: "Shopping for food",
      estMinutes: 9,
      pages: [
        {
          type: "intro",
          heading: "The French market tradition",
          body: [
            "Open-air markets (<em>les marchés</em>) are a Parisian institution. Most neighborhoods have a market a few mornings a week. Vendors sell produce, cheese, meat, fish, and flowers. It's lively, social, and a great place to practice French.",
            "Quantities are metric: ask for produce in <em>grammes</em> or <em>kilos</em>. A common request is <em>une livre</em> (500g, literally 'a pound') or <em>un demi-kilo</em>. For small items: <em>j'en prends deux</em> (I'll take two of them).",
            "The pronoun <strong>en</strong> replaces 'de + noun' — it means 'some of it/them'. <em>Vous avez des tomates? Oui, j'en prends un kilo.</em> (Do you have tomatoes? Yes, I'll take a kilo of them.)",
          ],
          keyPoint: "en = 'some of it/them', replacing de + noun. J'en prends deux = I'll take two (of them).",
        },
        {
          type: "vocab",
          heading: "Quantities & market vocabulary",
          items: [
            { fr: "un kilo (de)", en: "a kilo (of)" },
            { fr: "un demi-kilo / une livre", en: "half a kilo / a 'pound' (500g)" },
            { fr: "cent grammes (de)", en: "100 grams (of)" },
            { fr: "une douzaine (d'œufs)", en: "a dozen (eggs)" },
            { fr: "une tranche (de jambon)", en: "a slice (of ham)" },
            { fr: "un morceau (de fromage)", en: "a piece (of cheese)" },
            { fr: "une botte (de radis)", en: "a bunch (of radishes)" },
            { fr: "J'en prends deux.", en: "I'll take two of them.", note: "en = of them" },
            { fr: "Et avec ça?", en: "Anything else? (vendor's phrase)" },
            { fr: "Ce sera tout.", en: "That'll be all." },
            { fr: "Vous avez de la monnaie?", en: "Do you have change?" },
          ],
        },
        {
          type: "dialogue",
          heading: "At the market",
          lines: [
            { speaker: "Vendor", fr: "Bonjour! Qu'est-ce qu'il vous faut?", en: "Hello! What do you need?" },
            { speaker: "You", fr: "Un kilo de tomates, s'il vous plaît.", en: "A kilo of tomatoes, please." },
            { speaker: "Vendor", fr: "Voilà. Et avec ça?", en: "Here you go. Anything else?" },
            { speaker: "You", fr: "Ces pommes ont l'air bonnes. J'en prends six.", en: "These apples look good. I'll take six." },
            { speaker: "Vendor", fr: "Six pommes. Ce sera tout?", en: "Six apples. Will that be all?" },
            { speaker: "You", fr: "Oui, ce sera tout. Ça fait combien?", en: "Yes, that'll be all. How much is that?" },
            { speaker: "Vendor", fr: "Sept euros cinquante.", en: "Seven euros fifty." },
          ],
        },
        {
          type: "fillBlank",
          heading: "Quantities practice",
          items: [
            { template: "Je voudrais ___ de jambon. (100 g)", answer: "cent grammes", en: "I'd like 100 grams of ham." },
            { template: "Vous avez des œufs? J'___ prends une douzaine.", answer: "en", en: "Do you have eggs? I'll take a dozen.", options: ["en", "y", "le", "des"] },
            { template: "Un ___ de fromage, s'il vous plaît. (piece)", answer: "morceau", en: "A piece of cheese, please.", options: ["tranche", "morceau", "botte", "kilo"] },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "en-to-fr",
          prompt: "A kilo of apples and half a kilo of cherries, please.",
          reference: "Un kilo de pommes et un demi-kilo de cerises, s'il vous plaît.",
          hint: "cerises = cherries; demi-kilo = half a kilo",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "'Une livre' at a French market means…", options: ["A book", "About 500 grams", "One kilo", "One liter"], correct: 1 },
      { q: "The pronoun 'en' replaces…", options: ["a place", "de + noun ('some of it')", "the subject", "an indirect object"], correct: 1 },
      { q: "'Et avec ça?' means…", options: ["How much?", "Anything else?", "Is that all?", "Do you have change?"], correct: 1 },
      { q: "'Une tranche de jambon' is…", options: ["a kilo of ham", "a slice of ham", "a packet of ham", "a leg of ham"], correct: 1 },
      { q: "'J'en prends deux' means…", options: ["I have two", "I'll take two of them", "Two please", "It's two euros"], correct: 1 },
      { q: "'Ce sera tout' means…", options: ["That's everything/all", "It's all there", "All together", "That's too much"], correct: 0 },
    ],
  },
};

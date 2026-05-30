import type { DailyRead } from "../types";

export const READ_RESTAURANT: DailyRead = {
  slug: "restaurant-dinner",
  order: 4,
  stageUnlock: 2,
  difficulty: 6,
  titleFr: "Un dîner au restaurant",
  titleEn: "A dinner at the restaurant",
  intro:
    "Dinner at a Paris brasserie. Present tense with 'je voudrais' and some longer sentences. A few subordinate clauses appear. Tap any word to save it.",
  paragraphs: [
    {
      fr: "Ce soir, je vais dans un petit restaurant près de mon hôtel. J'ai réservé une table pour une personne.",
      en: "Tonight, I'm going to a small restaurant near my hotel. I've reserved a table for one.",
    },
    {
      fr: "Le serveur m'accueille à la porte. « Bonsoir ! Vous avez réservé ? » Je réponds que oui.",
      en: "The waiter greets me at the door. \"Good evening! Do you have a reservation?\" I answer that I do.",
    },
    {
      fr: "Il me donne une table près de la fenêtre. Je regarde la carte. Il y a beaucoup de choix.",
      en: "He gives me a table near the window. I look at the menu. There are lots of choices.",
    },
    {
      fr: "Comme entrée, je voudrais la soupe à l'oignon. Comme plat principal, je prends le steak-frites.",
      en: "As a starter, I'd like the French onion soup. As a main course, I'll have steak and chips.",
    },
    {
      fr: "« Votre steak, vous le voulez comment ? » demande le serveur. « À point, s'il vous plaît », je dis.",
      en: "\"How would you like your steak?\" the waiter asks. \"Medium, please,\" I say.",
    },
    {
      fr: "Le repas est délicieux. La soupe est chaude et le steak est parfait. Je bois un verre de vin rouge.",
      en: "The meal is delicious. The soup is hot and the steak is perfect. I drink a glass of red wine.",
    },
    {
      fr: "Après le plat, le serveur propose un dessert. Je choisis la tarte tatin, parce que j'adore les pommes.",
      en: "After the main course, the waiter offers a dessert. I choose the tarte tatin, because I love apples.",
    },
    {
      fr: "Enfin, je demande l'addition. Le repas coûte trente euros. Je laisse un petit pourboire et je dis : « C'était excellent, merci ! »",
      en: "Finally, I ask for the bill. The meal costs thirty euros. I leave a small tip and say: \"It was excellent, thank you!\"",
    },
  ],
  vocabSpotlight: [
    { fr: "réserver", en: "to reserve / book" },
    { fr: "la carte", en: "the menu" },
    { fr: "l'entrée", en: "the starter (first course)" },
    { fr: "le plat principal", en: "the main course" },
    { fr: "à point", en: "medium (cooked)" },
    { fr: "le dessert", en: "dessert" },
    { fr: "l'addition", en: "the bill" },
    { fr: "le pourboire", en: "the tip" },
  ],
  comprehension: [
    {
      q: "How many people is the table reserved for?",
      options: ["one", "two", "three", "four"],
      correct: 0,
    },
    {
      q: "What does the narrator choose as a starter?",
      options: ["salad", "French onion soup", "escargots", "pâté"],
      correct: 1,
    },
    {
      q: "How does the narrator want the steak cooked?",
      options: ["rare", "medium (à point)", "well done", "blue"],
      correct: 1,
    },
    {
      q: "Why does the narrator choose the tarte tatin?",
      options: ["it's cheap", "the waiter recommends it", "he loves apples", "it's the only dessert"],
      correct: 2,
    },
    {
      q: "How much does the meal cost?",
      options: ["€20", "€25", "€30", "€40"],
      correct: 2,
    },
  ],
};

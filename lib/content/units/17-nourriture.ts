import type { Unit } from "../types";

export const UNIT_NOURRITURE: Unit = {
  slug: "nourriture",
  stage: 4,
  order: 17,
  icon: "🥖",
  title: "Food vocab deep dive",
  tagline: "Fromages, vins, légumes, viandes, verbes de cuisine.",
  lessons: [
    {
      slug: "nourriture-main",
      title: "French food vocabulary",
      estMinutes: 10,
      pages: [
        {
          type: "intro",
          heading: "France and food — a serious relationship",
          body: [
            "France has ~1,200 named cheeses, 14 wine regions, and the first modern restaurant (Paris, 1765). Food is deeply tied to French identity — discussing what you're eating, where ingredients come from, and how something was prepared is normal dinner conversation.",
            "French has precise vocabulary for cooking: <em>mijoter</em> (to simmer), <em>saisir</em> (to sear), <em>émincer</em> (to slice thinly), <em>battre</em> (to beat). Menus often describe preparation methods, so this vocabulary helps.",
          ],
        },
        {
          type: "vocab",
          heading: "Vegetables & fruits",
          items: [
            { fr: "les légumes", en: "vegetables" },
            { fr: "la pomme de terre", en: "the potato", note: "literally 'apple of the earth'" },
            { fr: "la tomate", en: "the tomato" },
            { fr: "les haricots verts", en: "green beans" },
            { fr: "la salade / la laitue", en: "salad greens / lettuce" },
            { fr: "les champignons", en: "mushrooms" },
            { fr: "les fruits", en: "fruit" },
            { fr: "la pomme / la poire / la pêche", en: "apple / pear / peach" },
            { fr: "le raisin", en: "grapes (also: le raisin sec = raisins)" },
            { fr: "la fraise / la framboise", en: "strawberry / raspberry" },
          ],
        },
        {
          type: "vocab",
          heading: "Meat, fish & dairy",
          items: [
            { fr: "le bœuf", en: "beef" },
            { fr: "le poulet", en: "chicken" },
            { fr: "le porc", en: "pork" },
            { fr: "l'agneau", en: "lamb" },
            { fr: "le saumon / le thon / la sole", en: "salmon / tuna / sole (fish)" },
            { fr: "les fruits de mer", en: "seafood" },
            { fr: "le fromage", en: "cheese" },
            { fr: "le beurre", en: "butter" },
            { fr: "la crème fraîche", en: "crème fraîche (thick soured cream)" },
            { fr: "les œufs", en: "eggs" },
          ],
        },
        {
          type: "vocab",
          heading: "Cooking methods",
          items: [
            { fr: "cuit au four", en: "baked / roasted (in the oven)" },
            { fr: "grillé/e", en: "grilled" },
            { fr: "à la vapeur", en: "steamed" },
            { fr: "frit/e", en: "fried" },
            { fr: "mijoté/e", en: "simmered / slow-cooked" },
            { fr: "cru/e", en: "raw" },
            { fr: "bien cuit / saignant / à point", en: "well done / rare / medium" },
          ],
        },
        {
          type: "multipleChoice",
          heading: "Food vocab check",
          questions: [
            {
              q: "'La pomme de terre' literally means…",
              options: ["apple of the earth (potato)", "apple tree", "stone fruit", "earth apple (same)"],
              correct: 0,
              fb: "Literally 'apple of the earth' — that's the French word for potato!",
            },
            {
              q: "'Mijoté' on a menu means…",
              options: ["grilled", "simmered / slow-cooked", "raw", "fried"],
              correct: 1,
              fb: "Mijoté = simmered slowly. Often used for stews and braises.",
            },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "fr-to-en",
          prompt: "Je voudrais le poulet grillé avec des haricots verts, s'il vous plaît.",
          reference: "I'd like the grilled chicken with green beans, please.",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "'Les haricots verts' are…", options: ["dried beans", "lentils", "green beans", "peas"], correct: 2 },
      { q: "'Cru' means…", options: ["cooked", "raw", "grilled", "baked"], correct: 1 },
      { q: "'Les fruits de mer' are…", options: ["fresh fruits", "sea fruits (seafood)", "dried fruits", "fruit desserts"], correct: 1 },
      { q: "'Le bœuf' is…", options: ["lamb", "pork", "beef", "chicken"], correct: 2 },
      { q: "'Cuit au four' means…", options: ["steamed", "fried", "baked / roasted in the oven", "grilled"], correct: 2 },
      { q: "'La crème fraîche' is…", options: ["fresh cream = whipped cream", "thick soured cream", "ice cream", "yogurt"], correct: 1 },
    ],
  },
};

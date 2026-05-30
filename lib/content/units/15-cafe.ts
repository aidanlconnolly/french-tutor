import type { Unit } from "../types";

export const UNIT_CAFE: Unit = {
  slug: "cafe",
  stage: 4,
  order: 15,
  icon: "☕",
  title: "At the café",
  tagline: "Culture du café, comptoir vs terrasse, un café serré.",
  lessons: [
    {
      slug: "cafe-main",
      title: "French café culture",
      estMinutes: 9,
      pages: [
        {
          type: "intro",
          heading: "The café as social institution",
          body: [
            "The French café is not Starbucks. It's a social space where you can sit for hours over one coffee without being rushed. A waiter will rarely bring your bill unprompted — you must ask: <em>L'addition, s'il vous plaît.</em>",
            "<strong>Comptoir vs en salle vs en terrasse</strong>: Standing at the bar (<em>au comptoir</em>) is cheaper than sitting at a table inside (<em>en salle</em>), which may be cheaper than sitting outside (<em>en terrasse</em>). Prices vary by venue and are posted by law.",
            "Coffee in France defaults to a small, strong espresso (<em>un café</em>). If you want a long black, ask for <em>un café allongé</em>. <em>Un café crème</em> or <em>un cappuccino</em> is the closest to a latte. Ordering a 'café au lait' marks you as a tourist.",
          ],
          tip: {
            label: "Tipping at cafés",
            body: "Service is included by law in France (15%). There's no obligation to tip, but leaving the small change (50 cents to 1 euro for a coffee) is a nice gesture. Never feel obligated to tip 15–20% as in the US.",
          },
        },
        {
          type: "vocab",
          heading: "Café drinks",
          items: [
            { fr: "un café (un expresso)", en: "an espresso", note: "the default 'coffee' in France" },
            { fr: "un café allongé", en: "a long black / Americano", note: "diluted espresso" },
            { fr: "un café crème / un crème", en: "espresso with hot milk (like a cappuccino)" },
            { fr: "un café noisette", en: "espresso with a dash of milk", note: "noisette = hazelnut (color)" },
            { fr: "un thé (au citron / au lait)", en: "tea (with lemon / with milk)" },
            { fr: "un jus d'orange pressé", en: "freshly squeezed orange juice" },
            { fr: "une eau plate / gazeuse", en: "still / sparkling water" },
            { fr: "un chocolat chaud", en: "a hot chocolate" },
            { fr: "une bière pression", en: "a draught beer", note: "'pression' literally means pressure" },
            { fr: "un verre de vin rouge/blanc/rosé", en: "a glass of red/white/rosé wine" },
          ],
        },
        {
          type: "vocab",
          heading: "Café food & phrases",
          items: [
            { fr: "un croissant", en: "a croissant", note: "plain or au beurre (buttery)" },
            { fr: "une tartine", en: "buttered toast / bread slice", note: "common breakfast order" },
            { fr: "un croque-monsieur", en: "a grilled ham and cheese sandwich", note: "croque-madame = with a fried egg" },
            { fr: "Qu'est-ce que vous désirez?", en: "What would you like? (waiter to customer)" },
            { fr: "Je prends…", en: "I'll have… (literally: I take)", note: "casual ordering phrase" },
            { fr: "Pour moi, ce sera…", en: "For me, it will be…", note: "slightly more formal" },
            { fr: "L'addition, s'il vous plaît.", en: "The bill, please." },
            { fr: "Gardez la monnaie.", en: "Keep the change." },
          ],
        },
        {
          type: "dialogue",
          heading: "Ordering at a Paris café",
          lines: [
            { speaker: "Waiter", fr: "Bonjour! Qu'est-ce que vous désirez?", en: "Good morning! What would you like?" },
            { speaker: "You", fr: "Bonjour. Je prends un café crème et une tartine, s'il vous plaît.", en: "Good morning. I'll have a café crème and a tartine, please." },
            { speaker: "Waiter", fr: "Très bien. En salle ou en terrasse?", en: "Very good. Inside or on the terrace?" },
            { speaker: "You", fr: "En terrasse, s'il vous plaît.", en: "On the terrace, please." },
            { speaker: "Waiter", fr: "Voilà votre commande. Bon appétit!", en: "Here is your order. Enjoy!" },
            { speaker: "You", fr: "Merci. L'addition quand vous aurez le temps.", en: "Thank you. The bill whenever you have a moment." },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "en-to-fr",
          prompt: "Two espressos and a croissant, please. How much is that?",
          reference: "Deux cafés et un croissant, s'il vous plaît. C'est combien?",
          hint: "deux = two; c'est combien? = how much is that?",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "In French cafés, ordering 'un café' gets you…", options: ["a large filter coffee", "an espresso", "a coffee with milk", "a decaf"], correct: 1 },
      { q: "'Au comptoir' means…", options: ["on the terrace", "at the bar / counter", "inside the café", "at a table"], correct: 1 },
      { q: "How do you ask for the bill?", options: ["Merci beaucoup!", "Gardez la monnaie.", "L'addition, s'il vous plaît.", "Bonne journée!"], correct: 2 },
      { q: "'Un café allongé' is…", options: ["an espresso", "a diluted espresso / long black", "coffee with milk", "iced coffee"], correct: 1 },
      { q: "Prices in French cafés can vary because…", options: ["It's random", "Standing at the bar (comptoir) is cheaper than sitting", "It depends on the waiter", "Tourists pay more"], correct: 1 },
      { q: "'Gardez la monnaie' means…", options: ["The bill please", "Keep the change", "Thank you very much", "Here's the menu"], correct: 1 },
    ],
  },
};

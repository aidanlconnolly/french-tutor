import type { Unit } from "../types";

export const UNIT_SPECIALITES: Unit = {
  slug: "specialites",
  stage: 4,
  order: 19,
  icon: "🥐",
  title: "French & regional specialties",
  tagline: "Croissant, baguette, escargot, crêpes, steak-frites.",
  lessons: [
    {
      slug: "specialites-main",
      title: "Iconic French foods & regional specialties",
      estMinutes: 9,
      pages: [
        {
          type: "intro",
          heading: "French cuisine — regional diversity",
          body: [
            "France's cuisine varies dramatically by region: Brittany is famous for crêpes, butter, and seafood; Lyon (<em>capitale gastronomique</em>) for quenelles and bouchon restaurants; Alsace for choucroute and tarte flambée; Normandy for cheese (Camembert, Livarot), cream sauces, and calvados.",
            "Paris itself is not a cuisine-specific city — it's a showcase for the best of all regions. A good Parisian <em>brasserie</em> (traditional restaurant serving French classics) will have steak-frites, escargot, and French onion soup (<em>soupe à l'oignon</em>).",
          ],
        },
        {
          type: "vocab",
          heading: "Iconic French dishes",
          items: [
            { fr: "la baguette", en: "the baguette", note: "French law protects the name — must be made on-site" },
            { fr: "le croissant (au beurre)", en: "the croissant (buttery)", note: "the flaky buttery version" },
            { fr: "les escargots (de Bourgogne)", en: "snails (Burgundy style)", note: "in garlic butter, served in shells" },
            { fr: "le steak-frites", en: "steak and chips", note: "the brasserie classic" },
            { fr: "la soupe à l'oignon", en: "French onion soup", note: "with melted cheese and crouton on top" },
            { fr: "la crêpe", en: "the crêpe (thin pancake)", note: "sweet (dessert) or savoury (galette)" },
            { fr: "la galette (de sarrasin)", en: "savoury buckwheat crêpe", note: "Breton speciality" },
            { fr: "le confit de canard", en: "duck confit", note: "slow-cooked salted duck leg" },
            { fr: "le coq au vin", en: "chicken braised in wine" },
            { fr: "la bouillabaisse", en: "fish stew from Marseille" },
            { fr: "la tarte tatin", en: "upside-down apple tart", note: "warm caramelized apples" },
            { fr: "les macarons", en: "macarons", note: "not the same as macaroons" },
          ],
        },
        {
          type: "vocab",
          heading: "Famous French cheeses",
          items: [
            { fr: "le Camembert", en: "Camembert", note: "soft, white rind, Normandy" },
            { fr: "le Brie", en: "Brie", note: "similar to Camembert, Île-de-France" },
            { fr: "le Roquefort", en: "Roquefort", note: "blue sheep's milk cheese, strong" },
            { fr: "le Comté", en: "Comté", note: "hard, nutty, Jura region" },
            { fr: "le chèvre", en: "goat's cheese", note: "from Loire Valley" },
          ],
        },
        {
          type: "multipleChoice",
          heading: "French food knowledge",
          questions: [
            {
              q: "A 'galette de sarrasin' is…",
              options: ["a sweet crêpe", "a savoury buckwheat crêpe", "a type of biscuit", "a regional bread"],
              correct: 1,
              fb: "Galette de sarrasin = savoury crêpe made with buckwheat. A Breton speciality.",
            },
            {
              q: "Escargots de Bourgogne are served…",
              options: ["Raw with lemon", "In garlic butter in their shells", "Grilled without sauce", "In a soup"],
              correct: 1,
              fb: "Escargots de Bourgogne = snails in garlic-parsley butter, served in their shells with little forks.",
            },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "en-to-fr",
          prompt: "Do you have any recommendations? I'd like to try something typically French.",
          reference: "Vous avez des recommandations? Je voudrais essayer quelque chose de typiquement français.",
          hint: "quelque chose de = something (with adj); typiquement = typically",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "The 'capitale gastronomique' of France is…", options: ["Paris", "Bordeaux", "Lyon", "Marseille"], correct: 2 },
      { q: "A 'tarte tatin' is…", options: ["A cheese tart", "An upside-down caramelized apple tart", "A fruit flan", "A savory quiche"], correct: 1 },
      { q: "Roquefort is made from…", options: ["cow's milk", "goat's milk", "sheep's milk", "buffalo milk"], correct: 2 },
      { q: "'Le confit de canard' is…", options: ["braised lamb", "slow-cooked duck leg", "grilled chicken", "pork belly"], correct: 1 },
      { q: "A French baguette by law must be…", options: ["Made in France only", "Made on-site (not pre-made)", "Sourdough", "A specific length"], correct: 1 },
      { q: "Bouillabaisse comes from…", options: ["Lyon", "Paris", "Bordeaux", "Marseille"], correct: 3 },
    ],
  },
};

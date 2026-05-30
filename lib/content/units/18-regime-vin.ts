import type { Unit } from "../types";

export const UNIT_REGIME_VIN: Unit = {
  slug: "regime-vin",
  stage: 4,
  order: 18,
  icon: "🍷",
  title: "Wine & dietary needs",
  tagline: "Vin de la maison, végétarien, je suis allergique à…",
  lessons: [
    {
      slug: "regime-vin-main",
      title: "Wine vocabulary & dietary restrictions",
      estMinutes: 8,
      pages: [
        {
          type: "intro",
          heading: "French wine & communicating dietary needs",
          body: [
            "France has 14 major wine regions: Bordeaux (bold reds), Bourgogne/Burgundy (elegant reds and whites), Champagne, Loire Valley, Alsace, Rhône, Provence, and more. Each region has specific rules about grape varieties and production.",
            "On menus, look for <em>AOP</em> (Appellation d'Origine Protégée) — a quality guarantee tied to a specific region and production method.",
            "For dietary restrictions, France is improving but still lags behind some countries. Vegetarianism is widely understood; veganism less so. Halal and kosher options exist in Paris but aren't universal. Always ask clearly and specifically — don't assume.",
          ],
        },
        {
          type: "vocab",
          heading: "Wine vocabulary",
          items: [
            { fr: "le vin rouge / blanc / rosé", en: "red / white / rosé wine" },
            { fr: "le vin de la maison", en: "house wine", note: "the cheapest option, usually regional" },
            { fr: "sec / demi-sec / doux", en: "dry / medium-dry / sweet" },
            { fr: "une bouteille / une carafe / un verre", en: "a bottle / a carafe / a glass" },
            { fr: "le Bordeaux / le Bourgogne", en: "Bordeaux / Burgundy wine" },
            { fr: "le champagne / le crémant", en: "champagne / sparkling wine (non-Champagne)" },
            { fr: "léger / corsé", en: "light / full-bodied" },
            { fr: "fruité / tannique", en: "fruity / tannic" },
          ],
        },
        {
          type: "vocab",
          heading: "Dietary restrictions",
          items: [
            { fr: "Je suis végétarien/ne.", en: "I'm vegetarian." },
            { fr: "Je suis végétalien/ne / vegan.", en: "I'm vegan." },
            { fr: "Je suis allergique à…", en: "I'm allergic to…" },
            { fr: "Je suis intolérant/e au gluten / au lactose.", en: "I'm gluten / lactose intolerant." },
            { fr: "Sans gluten, s'il vous plaît.", en: "Gluten-free, please." },
            { fr: "Est-ce qu'il y a de la viande dans ce plat?", en: "Is there meat in this dish?" },
            { fr: "Je ne mange pas de porc.", en: "I don't eat pork." },
            { fr: "les noix / les arachides / les fruits de mer", en: "nuts / peanuts / seafood (common allergens)" },
          ],
        },
        {
          type: "dialogue",
          heading: "Ordering with restrictions",
          lines: [
            { speaker: "You", fr: "Excusez-moi, je suis allergique aux noix. Est-ce que la tarte tatin en contient?", en: "Excuse me, I'm allergic to nuts. Does the tarte tatin contain any?" },
            { speaker: "Waiter", fr: "Non, notre tarte tatin est sans noix. Elle est faite avec des pommes et du caramel.", en: "No, our tarte tatin is nut-free. It's made with apples and caramel." },
            { speaker: "You", fr: "Parfait. Et pour le vin, que recommandez-vous?", en: "Perfect. And for wine, what do you recommend?" },
            { speaker: "Waiter", fr: "Un Sancerre blanc, très fruité. Ou notre vin de la maison, plus léger.", en: "A Sancerre white, very fruity. Or our house wine, lighter." },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "en-to-fr",
          prompt: "I'm vegetarian. Is there meat in the soup?",
          reference: "Je suis végétarien/ne. Est-ce qu'il y a de la viande dans la soupe?",
          hint: "il y a = there is; de la viande = some meat",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "'Sec' for wine means…", options: ["sparkling", "dry", "sweet", "light"], correct: 1 },
      { q: "How do you say 'I'm allergic to nuts'?", options: ["Je déteste les noix.", "Je suis allergique aux noix.", "Je n'aime pas les noix.", "Les noix me font mal."], correct: 1 },
      { q: "'Le vin de la maison' is…", options: ["The chef's personal wine", "The house wine", "The best wine", "A regional appellation"], correct: 1 },
      { q: "AOP on a wine label stands for…", options: ["Alcool Ordinaire Palatable", "Appellation d'Origine Protégée", "Authorized Old Production", "Association of Paris"], correct: 1 },
      { q: "How do you ask 'Is there meat in this dish?'", options: ["Y a-t-il de la viande?", "Est-ce qu'il y a de la viande dans ce plat?", "Ce plat est végétarien?", "Both B and C work"], correct: 3 },
      { q: "'Corsé' for wine means…", options: ["light-bodied", "sparkling", "full-bodied", "off-dry"], correct: 2 },
    ],
  },
};

import type { Unit } from "../types";

export const UNIT_SHOPPING: Unit = {
  slug: "shopping",
  stage: 6,
  order: 25,
  icon: "🛍️",
  title: "Money & shopping",
  tagline: "Combien ça coûte, réduction, payer par carte?",
  lessons: [
    {
      slug: "shopping-main",
      title: "Shopping in France",
      estMinutes: 9,
      pages: [
        {
          type: "intro",
          heading: "Shopping culture in France",
          body: [
            "France is famous for its shopping — from the grands magasins (department stores) like Galeries Lafayette and Le Bon Marché to the small boutiques in the Marais and Saint-Germain.",
            "The <em>soldes</em> (sales) happen twice a year by law: January–February (winter sales) and July–August (summer sales). Discounts of 30–70% are genuine. Outside soldes, French shops rarely negotiate on price — haggling is not the norm.",
            "Card payment is widely accepted but some smaller cafés and markets still prefer cash. It's worth having a few euros on you.",
          ],
        },
        {
          type: "vocab",
          heading: "Shopping vocabulary",
          items: [
            { fr: "Combien ça coûte? / C'est combien?", en: "How much does it cost?" },
            { fr: "C'est (trop) cher.", en: "It's (too) expensive." },
            { fr: "C'est bon marché / pas cher.", en: "It's cheap / not expensive." },
            { fr: "les soldes", en: "the sales", note: "twice a year in France by law" },
            { fr: "une réduction / un rabais", en: "a discount" },
            { fr: "Je peux essayer?", en: "Can I try it on?", note: "for clothes" },
            { fr: "la cabine d'essayage", en: "the fitting room" },
            { fr: "la taille / la pointure", en: "the size (clothing) / the size (shoes)" },
            { fr: "Vous avez ça en…?", en: "Do you have it in…? (color/size)" },
            { fr: "Je le prends / Je vais le prendre.", en: "I'll take it." },
            { fr: "Vous acceptez les cartes?", en: "Do you take cards?" },
            { fr: "le reçu / la facture", en: "the receipt / the invoice" },
          ],
        },
        {
          type: "dialogue",
          heading: "In a clothing shop",
          lines: [
            { speaker: "You", fr: "Bonjour. Je cherche une veste pour l'été.", en: "Hello. I'm looking for a jacket for the summer." },
            { speaker: "Assistant", fr: "Voilà nos nouveautés. Vous faites quelle taille?", en: "Here are our new arrivals. What size do you take?" },
            { speaker: "You", fr: "Du 40. Est-ce que je peux essayer celle-ci?", en: "Size 40. Can I try this one on?" },
            { speaker: "Assistant", fr: "Bien sûr! La cabine est au fond à droite.", en: "Of course! The fitting room is at the back on the right." },
            { speaker: "You", fr: "C'est un peu grand. Vous avez ça en 38?", en: "It's a bit big. Do you have it in 38?" },
            { speaker: "Assistant", fr: "Je vais vérifier.", en: "I'll check." },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "en-to-fr",
          prompt: "How much is this scarf? Do you have a discount?",
          reference: "Combien coûte cette écharpe? Vous avez une réduction?",
          hint: "écharpe = scarf; cette = this (f); combien coûte = how much costs (formal order)",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "The French 'soldes' happen…", options: ["All year round", "Twice a year (Jan-Feb and Jul-Aug)", "Only in December", "Only in Paris"], correct: 1 },
      { q: "'La cabine d'essayage' is…", options: ["The checkout", "The fitting room", "The changing area for swimwear only", "The storage room"], correct: 1 },
      { q: "'C'est bon marché' means…", options: ["Good quality", "Cheap / good price", "Too expensive", "Not available"], correct: 1 },
      { q: "How do you ask 'Do you have it in size 40?'", options: ["Avez-vous 40?", "Vous avez ça en 40?", "Je veux 40.", "Donnez-moi la taille 40."], correct: 1 },
      { q: "'La pointure' refers to…", options: ["Clothing size", "Shoe size", "Quality rating", "Price label"], correct: 1 },
      { q: "Haggling in French shops is…", options: ["Common and expected", "Not the norm — prices are fixed", "Only at markets", "Illegal"], correct: 1 },
    ],
  },
};

import type { Unit } from "../types";

export const UNIT_RESTAURANT: Unit = {
  slug: "restaurant",
  stage: 4,
  order: 16,
  icon: "🍽️",
  title: "At the restaurant",
  tagline: "Entrée → dessert, commander, l'addition, pourboire.",
  lessons: [
    {
      slug: "restaurant-main",
      title: "Dining in a French restaurant",
      estMinutes: 10,
      pages: [
        {
          type: "intro",
          heading: "The French meal structure",
          body: [
            "A full French meal follows: <em>l'apéritif</em> (pre-dinner drinks) → <em>l'entrée</em> (starter — not the main course!) → <em>le plat principal</em> (main course) → <em>le fromage</em> (cheese) → <em>le dessert</em> → <em>le café</em>.",
            "Note: in French, <em>l'entrée</em> is the starter, not the main. This trips up Americans constantly. When the menu says <em>entrée</em>, it means the first course.",
            "A <em>formule</em> or <em>menu</em> (set menu) gives you entrée + plat or plat + dessert at a fixed price — usually better value than ordering à la carte. Ask: <em>Vous avez un menu?</em>",
          ],
          tip: {
            label: "Don't ask for a doggy bag",
            body: "Asking to take leftovers home is unusual in French restaurants and considered slightly gauche. French law now requires restaurants to offer it on request, but don't expect it to be offered proactively.",
          },
        },
        {
          type: "vocab",
          heading: "Restaurant vocabulary",
          items: [
            { fr: "une table pour deux", en: "a table for two" },
            { fr: "la carte / le menu", en: "the à la carte menu / the set menu" },
            { fr: "l'entrée", en: "the starter / first course", note: "NOT the main course!" },
            { fr: "le plat (principal)", en: "the main course" },
            { fr: "le dessert", en: "dessert" },
            { fr: "le fromage", en: "cheese course" },
            { fr: "le serveur / la serveuse", en: "the waiter / waitress" },
            { fr: "la formule", en: "the set-price menu", note: "e.g. entrée + plat = €16" },
            { fr: "À point / Bien cuit / Saignant", en: "Medium / Well done / Rare (for steak)" },
            { fr: "Je suis végétarien/ne.", en: "I'm vegetarian." },
          ],
        },
        {
          type: "dialogue",
          heading: "At the restaurant",
          lines: [
            { speaker: "Waiter", fr: "Bonsoir. Vous avez réservé?", en: "Good evening. Do you have a reservation?" },
            { speaker: "You", fr: "Oui, une table au nom de Martin.", en: "Yes, a table under the name Martin." },
            { speaker: "Waiter", fr: "Par ici, s'il vous plaît. Voilà la carte.", en: "This way please. Here is the menu." },
            { speaker: "You", fr: "Vous avez une formule ce soir?", en: "Do you have a set menu tonight?" },
            { speaker: "Waiter", fr: "Oui, entrée + plat pour vingt euros.", en: "Yes, starter + main for twenty euros." },
            { speaker: "You", fr: "Parfait. Je prends la soupe et le steak, s'il vous plaît.", en: "Perfect. I'll have the soup and the steak, please." },
            { speaker: "Waiter", fr: "Votre steak, vous le voulez comment?", en: "How would you like your steak?" },
            { speaker: "You", fr: "À point, s'il vous plaît.", en: "Medium, please." },
          ],
        },
        {
          type: "vocab",
          heading: "Useful dining phrases",
          items: [
            { fr: "Excusez-moi, monsieur/madame!", en: "Excuse me! (to get waiter's attention)", note: "Say this loudly if needed" },
            { fr: "Qu'est-ce que vous recommandez?", en: "What do you recommend?" },
            { fr: "C'est compris?", en: "Is service included?", note: "Almost always yes in France" },
            { fr: "L'addition, s'il vous plaît.", en: "The bill, please." },
            { fr: "Vous acceptez les cartes?", en: "Do you accept cards?" },
            { fr: "C'était délicieux!", en: "It was delicious!" },
            { fr: "Je n'ai pas commandé ça.", en: "I didn't order that." },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "en-to-fr",
          prompt: "Excuse me, what do you recommend for the main course?",
          reference: "Excusez-moi, qu'est-ce que vous recommandez comme plat principal?",
          hint: "comme = as/for; plat principal = main course",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "In French, 'l'entrée' is…", options: ["The main course", "The starter / first course", "Dessert", "The set menu"], correct: 1 },
      { q: "'À point' for a steak means…", options: ["Rare", "Well done", "Medium", "Blue"], correct: 2 },
      { q: "How do you ask for the bill?", options: ["Merci beaucoup!", "L'addition s'il vous plaît.", "Je n'ai pas commandé ça.", "La formule?"], correct: 1 },
      { q: "A 'formule' at a French restaurant is…", options: ["A formula for the chef", "A fixed-price set menu", "A special dessert", "The wine list"], correct: 1 },
      { q: "Service is included in French restaurants…", options: ["Never", "Only at expensive restaurants", "Almost always by law", "Only if you tip"], correct: 2 },
      { q: "'C'était délicieux!' means…", options: ["It's delicious!", "It was delicious!", "That's my order!", "Can I have more?"], correct: 1 },
    ],
  },
};

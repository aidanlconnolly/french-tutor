import type { Unit } from "../types";

export const UNIT_DIRECTIONS: Unit = {
  slug: "directions",
  stage: 3,
  order: 11,
  icon: "🧭",
  title: "Asking for directions",
  tagline: "Droite, gauche, tout droit — excusez-moi, où se trouve…",
  lessons: [
    {
      slug: "directions-main",
      title: "Finding your way in Paris",
      estMinutes: 9,
      pages: [
        {
          type: "intro",
          heading: "Asking directions in French",
          body: [
            "Always start with <em>Excusez-moi</em> or <em>Pardon</em> before asking a direction. Parisians will warm up if you attempt French first. Even a broken attempt is better than starting in English.",
            "The key question forms: <em>Où est…?</em> (Where is…?) and <em>Où se trouve…?</em> (Where is… located? — slightly more polite). Also: <em>Pour aller à…?</em> (How do I get to…? — literally 'to go to').",
          ],
        },
        {
          type: "vocab",
          heading: "Direction vocabulary",
          items: [
            { fr: "à droite", en: "to the right" },
            { fr: "à gauche", en: "to the left" },
            { fr: "tout droit", en: "straight ahead" },
            { fr: "au bout de la rue", en: "at the end of the street" },
            { fr: "au coin", en: "at the corner" },
            { fr: "en face (de)", en: "opposite / across from" },
            { fr: "à côté (de)", en: "next to" },
            { fr: "près (de)", en: "near" },
            { fr: "loin (de)", en: "far (from)" },
            { fr: "traverser", en: "to cross" },
            { fr: "tourner", en: "to turn" },
            { fr: "continuer", en: "to continue" },
            { fr: "prendre la rue…", en: "take [street name] street" },
            { fr: "sur votre droite/gauche", en: "on your right/left" },
          ],
        },
        {
          type: "dialogue",
          heading: "Asking for directions",
          setup: "On a Paris street corner.",
          lines: [
            { speaker: "You", fr: "Excusez-moi, madame. Où se trouve le musée d'Orsay?", en: "Excuse me, ma'am. Where is the Orsay Museum?" },
            { speaker: "Passerby", fr: "C'est simple. Vous continuez tout droit jusqu'au fleuve.", en: "It's simple. You continue straight ahead until the river." },
            { speaker: "Passerby", fr: "Ensuite, tournez à gauche. Le musée est sur votre droite.", en: "Then turn left. The museum is on your right." },
            { speaker: "You", fr: "C'est loin à pied?", en: "Is it far on foot?" },
            { speaker: "Passerby", fr: "Non, environ dix minutes.", en: "No, about ten minutes." },
            { speaker: "You", fr: "Merci beaucoup!", en: "Thank you very much!" },
          ],
        },
        {
          type: "orderWords",
          heading: "Give the directions",
          items: [
            { tokens: ["Tournez", "à", "gauche", "au", "coin."], en: "Turn left at the corner." },
            { tokens: ["Continuez", "tout", "droit", "pendant", "cent", "mètres."], en: "Continue straight ahead for 100 metres." },
            { tokens: ["La", "boulangerie", "est", "en", "face", "de", "la", "poste."], en: "The bakery is opposite the post office." },
            { tokens: ["Prenez", "la", "première", "rue", "à", "droite."], en: "Take the first street on the right." },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "en-to-fr",
          prompt: "Excuse me, is the Eiffel Tower far from here?",
          reference: "Excusez-moi, la Tour Eiffel est loin d'ici?",
          hint: "loin de = far from; ici = here",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "'Tout droit' means…", options: ["to the right", "straight ahead", "to the left", "at the end"], correct: 1 },
      { q: "'En face de' means…", options: ["next to", "opposite / across from", "near", "far from"], correct: 1 },
      { q: "To ask politely 'where is the museum?'…", options: ["Où est le musée?", "Où se trouve le musée?", "Pour aller au musée?", "All of the above work"], correct: 3 },
      { q: "'Tournez à gauche' means…", options: ["Turn right", "Go straight", "Turn left", "Take the street"], correct: 2 },
      { q: "'À côté de' means…", options: ["far from", "opposite", "next to", "in front of"], correct: 2 },
      { q: "How do you say 'Is it far on foot?'", options: ["C'est loin à pied?", "C'est loin en voiture?", "Vous êtes loin?", "Je marche loin?"], correct: 0 },
    ],
  },
};

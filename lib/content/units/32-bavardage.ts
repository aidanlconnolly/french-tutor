import type { Unit } from "../types";

export const UNIT_BAVARDAGE: Unit = {
  slug: "bavardage",
  stage: 7,
  order: 32,
  icon: "🌤️",
  title: "Small talk",
  tagline: "Météo, sport, ah bon!, les bises — prendre congé.",
  lessons: [
    {
      slug: "bavardage-main",
      title: "The art of French small talk",
      estMinutes: 8,
      pages: [
        {
          type: "intro",
          heading: "Small talk, French style",
          body: [
            "The weather (<em>la météo</em>) is a universally safe small-talk topic in France, as elsewhere. Food and culture are also welcome. Money, salary, and overly personal questions are best avoided with people you've just met.",
            "French conversation uses lots of reactive expressions: <em>Ah bon?</em> (Oh really?), <em>C'est vrai?</em> (Is that true?), <em>Dis donc!</em> (Wow / Well!), <em>Tu m'étonnes!</em> (You don't say / No surprise there).",
            "Knowing how to gracefully end a conversation — <em>prendre congé</em> — matters. Phrases like <em>Bon, je vais y aller</em> (Well, I'd better go) and <em>On se voit bientôt</em> (See you soon) ease the exit.",
          ],
        },
        {
          type: "vocab",
          heading: "Weather & small-talk topics",
          items: [
            { fr: "Quel temps fait-il?", en: "What's the weather like?" },
            { fr: "Il fait beau / mauvais.", en: "The weather is nice / bad." },
            { fr: "Il fait chaud / froid.", en: "It's hot / cold." },
            { fr: "Il pleut / Il neige.", en: "It's raining / It's snowing." },
            { fr: "Il y a du vent / du soleil.", en: "It's windy / sunny." },
            { fr: "Quelle belle journée!", en: "What a beautiful day!" },
            { fr: "Tu as passé un bon week-end?", en: "Did you have a good weekend?" },
            { fr: "Tu suis le foot?", en: "Do you follow football/soccer?" },
          ],
        },
        {
          type: "vocab",
          heading: "Reactions & taking leave",
          items: [
            { fr: "Ah bon?", en: "Oh really?", note: "the most common reaction" },
            { fr: "C'est vrai?", en: "Is that true? / Really?" },
            { fr: "Dis donc!", en: "Well! / Wow!" },
            { fr: "Sans blague!", en: "No kidding!" },
            { fr: "Bon, je vais y aller.", en: "Well, I'd better go." },
            { fr: "Il faut que j'y aille.", en: "I have to go. (subjunctive)" },
            { fr: "On se voit bientôt!", en: "See you soon!" },
            { fr: "Passe une bonne journée / soirée!", en: "Have a good day / evening!" },
            { fr: "À la prochaine!", en: "Until next time!" },
          ],
        },
        {
          type: "dialogue",
          heading: "Casual chat",
          lines: [
            { speaker: "Voisin", fr: "Bonjour! Quelle belle journée, n'est-ce pas?", en: "Hello! What a beautiful day, isn't it?" },
            { speaker: "You", fr: "Oui, il fait enfin beau! Vous avez passé un bon week-end?", en: "Yes, the weather is finally nice! Did you have a good weekend?" },
            { speaker: "Voisin", fr: "Très bon, merci. On est allés à la campagne.", en: "Very good, thanks. We went to the countryside." },
            { speaker: "You", fr: "Ah bon? C'est super. Bon, je dois y aller. Bonne journée!", en: "Oh really? That's great. Well, I have to go. Have a good day!" },
            { speaker: "Voisin", fr: "Vous aussi! À bientôt!", en: "You too! See you soon!" },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "en-to-fr",
          prompt: "What lovely weather! Did you have a good weekend?",
          reference: "Quel beau temps! Tu as passé un bon week-end?",
          hint: "Quel beau temps! = What lovely weather!; tu as passé = did you have/spend",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "'Ah bon?' means…", options: ["That's good", "Oh really?", "Goodbye", "Good morning"], correct: 1 },
      { q: "'Il fait beau' means…", options: ["It's beautiful (object)", "The weather is nice", "He's handsome", "It's expensive"], correct: 1 },
      { q: "A safe small-talk topic in France is…", options: ["Salary", "The weather", "Political affiliation", "Personal income"], correct: 1 },
      { q: "'Prendre congé' means…", options: ["To take a holiday", "To gracefully end a conversation / take leave", "To complain", "To greet"], correct: 1 },
      { q: "'On se voit bientôt' means…", options: ["We see well", "See you soon", "We can see it", "Look over there"], correct: 1 },
      { q: "'Il faut que j'y aille' means…", options: ["I'm staying", "I have to go (subjunctive)", "I'll be there", "Let's go together"], correct: 1 },
    ],
  },
};

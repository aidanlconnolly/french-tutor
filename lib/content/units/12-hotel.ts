import type { Unit } from "../types";

export const UNIT_HOTEL: Unit = {
  slug: "hotel",
  stage: 3,
  order: 12,
  icon: "🏨",
  title: "Airport & hotel",
  tagline: "Check-in, réservation, chambre, réclamations.",
  lessons: [
    {
      slug: "hotel-main",
      title: "Navigating airports and hotels",
      estMinutes: 10,
      pages: [
        {
          type: "intro",
          heading: "CDG and Paris hotels",
          body: [
            "Charles de Gaulle (CDG) and Orly are the main Paris airports. CDG is vast — it has multiple terminals and a train station inside (RER B connects to central Paris in ~35 min for about €11.80). The Navigo pass covers this.",
            "Paris hotels range from tiny budget chambre d'hôtes to palatial palace hotels. Check-in (<em>l'enregistrement</em>) is typically from 2–3 pm; check-out (<em>le départ</em>) by 11 am–noon. Most receptionists speak English, but French first is always appreciated.",
          ],
        },
        {
          type: "vocab",
          heading: "Hotel vocabulary",
          items: [
            { fr: "une chambre (simple/double)", en: "a room (single/double)" },
            { fr: "une chambre avec salle de bains", en: "a room with bathroom" },
            { fr: "le petit-déjeuner inclus", en: "breakfast included" },
            { fr: "l'étage", en: "the floor / storey", note: "ground floor = rez-de-chaussée (RDC)" },
            { fr: "l'ascenseur", en: "the lift / elevator" },
            { fr: "le wifi", en: "the wifi" },
            { fr: "la réservation", en: "the reservation" },
            { fr: "l'enregistrement", en: "check-in" },
            { fr: "le départ", en: "check-out / departure" },
            { fr: "la clé / la carte magnétique", en: "the key / the key card" },
            { fr: "le sol / la moquette", en: "the floor / carpet" },
          ],
        },
        {
          type: "dialogue",
          heading: "Checking in",
          lines: [
            { speaker: "You", fr: "Bonjour. J'ai une réservation au nom de Johnson.", en: "Hello. I have a reservation under the name Johnson." },
            { speaker: "Receptionist", fr: "Oui, une chambre double pour trois nuits. Votre passeport, s'il vous plaît.", en: "Yes, a double room for three nights. Your passport, please." },
            { speaker: "You", fr: "Voilà. Est-ce que le petit-déjeuner est inclus?", en: "Here it is. Is breakfast included?" },
            { speaker: "Receptionist", fr: "Oui, le buffet est servi de sept à dix heures.", en: "Yes, the buffet is served from seven to ten." },
            { speaker: "You", fr: "Parfait. Ma chambre est à quel étage?", en: "Perfect. What floor is my room on?" },
            { speaker: "Receptionist", fr: "Au troisième étage. L'ascenseur est à gauche.", en: "On the third floor. The lift is on the left." },
          ],
        },
        {
          type: "vocab",
          heading: "Airport vocabulary",
          items: [
            { fr: "l'aéroport", en: "the airport" },
            { fr: "le terminal", en: "the terminal" },
            { fr: "l'enregistrement des bagages", en: "baggage check-in" },
            { fr: "les bagages à main", en: "hand luggage" },
            { fr: "la salle d'embarquement", en: "the departure gate" },
            { fr: "le vol", en: "the flight" },
            { fr: "le décollage / l'atterrissage", en: "take-off / landing" },
            { fr: "les douanes", en: "customs" },
            { fr: "le contrôle des passeports", en: "passport control" },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "en-to-fr",
          prompt: "Excuse me. I have a problem with my room. The shower doesn't work.",
          reference: "Excusez-moi. J'ai un problème avec ma chambre. La douche ne fonctionne pas.",
          hint: "ne fonctionne pas = doesn't work; la douche = the shower",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "Ground floor in a French hotel is called…", options: ["premier étage", "rez-de-chaussée", "sous-sol", "zéro étage"], correct: 1 },
      { q: "How do you say 'breakfast included'?", options: ["le déjeuner inclus", "le petit-déjeuner inclus", "le dîner inclus", "la nourriture incluse"], correct: 1 },
      { q: "'L'enregistrement' at a hotel means…", options: ["checkout", "check-in", "passport control", "room number"], correct: 1 },
      { q: "RER B from CDG to central Paris takes about…", options: ["10 minutes", "35 minutes", "1 hour", "2 hours"], correct: 1 },
      { q: "How do you say 'Do you have a reservation?'", options: ["Avez-vous une réservation?", "Est-ce que vous restez?", "Combien de nuits?", "C'est quel étage?"], correct: 0 },
      { q: "'La douche' means…", options: ["the bathroom", "the shower", "the wardrobe", "the sink"], correct: 1 },
    ],
  },
};

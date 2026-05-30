import type { Unit } from "../types";

export const UNIT_TRANSPORT: Unit = {
  slug: "transport",
  stage: 3,
  order: 10,
  icon: "🚇",
  title: "Getting around",
  tagline: "Métro, bus, RER, tickets, composter, correspondance.",
  lessons: [
    {
      slug: "transport-metro",
      title: "Paris public transport",
      estMinutes: 10,
      pages: [
        {
          type: "intro",
          heading: "The Paris metro — efficient but requires prep",
          body: [
            "Paris has one of the world's best metro systems: 16 lines, 300+ stations, running from ~5:30 am to ~1 am (2 am weekends). Lines are numbered and color-coded. Know your destination's <em>terminus</em> (end station) to know which direction to take.",
            "<strong>Composter son billet</strong> — validating your ticket — is essential. You must stamp your ticket before boarding. On the metro you do this at the turnstile; on suburban trains (RER, Transilien) there are separate stamping machines. Failure to validate means a fine.",
            "The <em>carnet</em> (book of 10 tickets) used to be the cheapest option; it was discontinued in 2021. Now the best value for visitors is the <em>Navigo Easy</em> rechargeable card or the <em>Navigo Découverte</em> weekly pass.",
          ],
          tip: {
            label: "Navigo vs t+ ticket",
            body: "A single t+ ticket covers any journey on metro, bus, tram (not RER outside zones 1-5). For 3+ days, a Navigo weekly pass (lundi–dimanche) usually beats buying individual tickets.",
          },
        },
        {
          type: "vocab",
          heading: "Transport vocabulary",
          items: [
            { fr: "le métro", en: "the metro / subway" },
            { fr: "le bus", en: "the bus" },
            { fr: "le RER", en: "the suburban express train", note: "runs through Paris center and out to suburbs" },
            { fr: "le tramway (le tram)", en: "the tram" },
            { fr: "un ticket / un billet", en: "a ticket", note: "ticket = metro/bus; billet = train" },
            { fr: "composter", en: "to validate / stamp a ticket", note: "MUST do before boarding" },
            { fr: "la correspondance", en: "the connection / transfer" },
            { fr: "le terminus", en: "the end of the line / terminus" },
            { fr: "la direction", en: "direction (line name)", note: "take the direction 'Châtelet'" },
            { fr: "le quai", en: "the platform" },
            { fr: "la sortie", en: "the exit" },
            { fr: "l'entrée", en: "the entrance" },
          ],
        },
        {
          type: "vocab",
          heading: "Useful phrases",
          items: [
            { fr: "Quelle ligne prend-on pour aller à…?", en: "Which line do we take to get to…?" },
            { fr: "C'est quelle direction?", en: "Which direction is it?" },
            { fr: "Je dois changer à…?", en: "Do I need to change at…?" },
            { fr: "Ça prend combien de temps?", en: "How long does it take?" },
            { fr: "Le prochain métro est dans combien de temps?", en: "How long until the next metro?" },
            { fr: "Est-ce que ce train va à…?", en: "Does this train go to…?" },
          ],
        },
        {
          type: "dialogue",
          heading: "At the metro station",
          setup: "You approach a staff member at Châtelet.",
          lines: [
            { speaker: "You", fr: "Excusez-moi. Je voudrais aller à la Tour Eiffel. C'est quelle ligne?", en: "Excuse me. I'd like to go to the Eiffel Tower. Which line is it?" },
            { speaker: "Agent", fr: "Prenez la ligne 9 direction Pont de Sèvres, et changez à Trocadéro.", en: "Take line 9 direction Pont de Sèvres, and change at Trocadéro." },
            { speaker: "You", fr: "Je dois composter mon billet?", en: "Do I need to validate my ticket?" },
            { speaker: "Agent", fr: "Oui, au tourniquet avant de descendre.", en: "Yes, at the turnstile before going down." },
            { speaker: "You", fr: "Merci! Ça prend combien de temps?", en: "Thank you! How long does it take?" },
            { speaker: "Agent", fr: "Environ vingt minutes.", en: "About twenty minutes." },
          ],
        },
        {
          type: "multipleChoice",
          heading: "Transport check",
          questions: [
            {
              q: "What does 'composter son billet' mean?",
              options: ["Buy a ticket", "Validate / stamp your ticket", "Check the timetable", "Find the platform"],
              correct: 1,
              fb: "You must validate your ticket before boarding — stamp it at the turnstile or machine.",
            },
            {
              q: "To know which direction to take on the metro, you look for…",
              options: ["The line color", "The terminus (end station)", "The ticket price", "The station name"],
              correct: 1,
              fb: "Paris metro directions are labelled by the terminus — the last station on the line in that direction.",
            },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "en-to-fr",
          prompt: "Excuse me, does this bus go to the Louvre?",
          reference: "Excusez-moi, est-ce que ce bus va au Louvre?",
          hint: "au = à + le; va = goes (aller conjugated)",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "'Composter son billet' means…", options: ["Buy a ticket", "Validate your ticket", "Lose your ticket", "Check in"], correct: 1 },
      { q: "The end station of a metro line is called…", options: ["la correspondance", "le quai", "le terminus", "la direction"], correct: 2 },
      { q: "'La correspondance' means…", options: ["the exit", "the transfer/connection", "the timetable", "the ticket"], correct: 1 },
      { q: "'La sortie' means…", options: ["the entrance", "the exit", "the platform", "the delay"], correct: 1 },
      { q: "The RER is…", options: ["A bus line", "A suburban express train", "A tram", "A taxi service"], correct: 1 },
      { q: "How do you ask 'How long does it take?'", options: ["Combien ça coûte?", "Ça prend combien de temps?", "À quelle heure part-il?", "Où est la gare?"], correct: 1 },
    ],
  },
};

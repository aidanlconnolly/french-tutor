import type { Unit } from "../types";

export const UNIT_ART_CULTURE: Unit = {
  slug: "art-culture",
  stage: 7,
  order: 30,
  icon: "🖼️",
  title: "Art & culture",
  tagline: "Musée, exposition, cinéma, grève — c'est magnifique.",
  lessons: [
    {
      slug: "art-culture-main",
      title: "Talking about art, cinema & culture",
      estMinutes: 9,
      pages: [
        {
          type: "intro",
          heading: "Culture is central to French identity",
          body: [
            "France treats culture as a public good. The state subsidizes cinema, theater, museums, and the arts heavily. The <em>Ministère de la Culture</em> protects the French language and cultural production.",
            "French cinema is world-renowned — the <em>Nouvelle Vague</em> (New Wave) of the 1950s–60s (Godard, Truffaut) reshaped film globally. Going to <em>le cinéma</em> remains popular, and Paris has dozens of small art-house theaters.",
            "One cultural note: <strong>la grève</strong> (the strike) is a frequent feature of French life. Transport strikes, museum closures, and demonstrations are common. Checking ahead saves frustration.",
          ],
        },
        {
          type: "vocab",
          heading: "Art & museum vocabulary",
          items: [
            { fr: "le musée", en: "the museum" },
            { fr: "l'exposition (l'expo)", en: "the exhibition" },
            { fr: "le tableau / la peinture", en: "the painting" },
            { fr: "la sculpture", en: "the sculpture" },
            { fr: "l'œuvre (d'art)", en: "the (art)work" },
            { fr: "le peintre / l'artiste", en: "the painter / the artist" },
            { fr: "l'impressionnisme", en: "Impressionism", note: "Monet, Renoir, Degas" },
            { fr: "C'est magnifique / impressionnant.", en: "It's magnificent / impressive." },
            { fr: "Ça ne me dit rien.", en: "It does nothing for me / I'm not into it." },
          ],
        },
        {
          type: "vocab",
          heading: "Cinema & culture vocabulary",
          items: [
            { fr: "le cinéma / le film", en: "the cinema / the film" },
            { fr: "une séance", en: "a screening / showing" },
            { fr: "en version originale (VO)", en: "in the original language (subtitled)", note: "VOST = with subtitles" },
            { fr: "doublé/e", en: "dubbed" },
            { fr: "le théâtre / la pièce", en: "the theater / the play" },
            { fr: "le réalisateur", en: "the director (of a film)" },
            { fr: "la grève", en: "the strike", note: "frequent in France" },
            { fr: "la manifestation (la manif)", en: "the demonstration / protest" },
            { fr: "Qu'est-ce que tu en penses?", en: "What do you think of it?" },
          ],
        },
        {
          type: "dialogue",
          heading: "Discussing an exhibition",
          lines: [
            { speaker: "Sophie", fr: "Tu as vu l'exposition Monet au musée d'Orsay?", en: "Did you see the Monet exhibition at the Orsay?" },
            { speaker: "You", fr: "Oui, hier. C'était magnifique!", en: "Yes, yesterday. It was magnificent!" },
            { speaker: "Sophie", fr: "Qu'est-ce que tu as préféré?", en: "What did you prefer?" },
            { speaker: "You", fr: "Les Nymphéas. Les couleurs sont impressionnantes.", en: "The Water Lilies. The colors are impressive." },
            { speaker: "Sophie", fr: "Je suis d'accord. On va au cinéma ce soir? Il y a un bon film en VO.", en: "I agree. Shall we go to the cinema tonight? There's a good film in the original language." },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "en-to-fr",
          prompt: "What do you think of this painting? I find it very impressive.",
          reference: "Qu'est-ce que tu penses de ce tableau? Je le trouve très impressionnant.",
          hint: "je le trouve = I find it; impressionnant = impressive",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "'En version originale (VO)' means a film is…", options: ["dubbed", "in the original language with subtitles", "silent", "remade"], correct: 1 },
      { q: "'La grève' means…", options: ["the museum", "the strike", "the gallery", "the demonstration"], correct: 1 },
      { q: "Impressionism is associated with…", options: ["Picasso", "Monet, Renoir, Degas", "Da Vinci", "Rodin"], correct: 1 },
      { q: "'Une exposition' is…", options: ["a play", "an exhibition", "a screening", "a strike"], correct: 1 },
      { q: "'Le réalisateur' is…", options: ["the actor", "the painter", "the film director", "the producer"], correct: 2 },
      { q: "'Ça ne me dit rien' means…", options: ["It says nothing to me / I'm not into it", "It's silent", "I don't understand", "It's forbidden"], correct: 0 },
    ],
  },
};

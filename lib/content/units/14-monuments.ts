import type { Unit } from "../types";

export const UNIT_MONUMENTS: Unit = {
  slug: "monuments",
  stage: 3,
  order: 14,
  icon: "🗼",
  title: "Parisian landmarks",
  tagline: "Tour Eiffel, Louvre, Marais, Montmartre, histoire.",
  lessons: [
    {
      slug: "monuments-main",
      title: "Key Paris landmarks & vocabulary",
      estMinutes: 9,
      pages: [
        {
          type: "intro",
          heading: "Paris — a city of monuments",
          body: [
            "Paris is divided into 20 <em>arrondissements</em> (districts) arranged in a clockwise spiral from the center. The 1st (Louvre, Île de la Cité) is the historic heart; the Marais spans the 3rd and 4th; Montmartre is in the 18th.",
            "The Seine divides the city into <em>la Rive Gauche</em> (Left Bank — intellectual, cafés, Latin Quarter) and <em>la Rive Droite</em> (Right Bank — commerce, Opéra, the Marais). Île de la Cité (Notre-Dame) sits in the middle.",
            "Entry to most national museums is free for EU residents under 26 and free on the first Sunday of the month for all. Book tickets online to skip queues — particularly for the Louvre and the Tour Eiffel.",
          ],
          tip: {
            label: "Book ahead",
            body: "The Louvre gets ~10,000 visitors a day. Without online tickets you may wait 2+ hours. The Torre Eiffel lift can be booked weeks in advance in summer. Musée d'Orsay is often quieter in the morning.",
          },
        },
        {
          type: "vocab",
          heading: "Famous Paris places",
          items: [
            { fr: "la Tour Eiffel", en: "the Eiffel Tower", note: "7th arr. — views from 2nd or 3rd floor" },
            { fr: "le Louvre", en: "the Louvre", note: "1st arr. — world's largest museum" },
            { fr: "le musée d'Orsay", en: "the Orsay Museum", note: "impressionists — Monet, Renoir, Van Gogh" },
            { fr: "Notre-Dame de Paris", en: "Notre-Dame Cathedral", note: "Île de la Cité — reopened 2024 after fire" },
            { fr: "le Sacré-Cœur", en: "Sacré-Cœur Basilica", note: "Montmartre — 18th arr." },
            { fr: "le Marais", en: "the Marais", note: "3rd/4th arr. — historic Jewish quarter, trendy cafés" },
            { fr: "Montmartre", en: "Montmartre", note: "artists' quarter, panoramic views of Paris" },
            { fr: "les Champs-Élysées", en: "the Champs-Élysées", note: "grand avenue — touristy but iconic" },
            { fr: "le Quartier Latin", en: "the Latin Quarter", note: "5th/6th arr. — students, bookshops" },
            { fr: "le Centre Pompidou", en: "the Pompidou Centre", note: "modern art — controversial architecture" },
          ],
        },
        {
          type: "vocab",
          heading: "Museum & sightseeing vocabulary",
          items: [
            { fr: "le billet / l'entrée", en: "the ticket / the entry" },
            { fr: "le tarif réduit", en: "the reduced price", note: "for students, seniors, EU under 26" },
            { fr: "l'exposition (temporaire)", en: "the (temporary) exhibition" },
            { fr: "la visite guidée", en: "the guided tour" },
            { fr: "le tableau / la peinture", en: "the painting" },
            { fr: "la sculpture", en: "the sculpture" },
            { fr: "chef-d'œuvre", en: "masterpiece" },
            { fr: "Quelle vue magnifique!", en: "What a magnificent view!" },
          ],
        },
        {
          type: "dialogue",
          heading: "Planning a day out",
          lines: [
            { speaker: "Éric", fr: "Tu es déjà allé au Louvre?", en: "Have you already been to the Louvre?" },
            { speaker: "You", fr: "Non, pas encore. C'est ouvert aujourd'hui?", en: "No, not yet. Is it open today?" },
            { speaker: "Éric", fr: "Oui, mais il faut réserver en ligne. La queue peut être très longue.", en: "Yes, but you need to book online. The queue can be very long." },
            { speaker: "You", fr: "Et le musée d'Orsay, c'est bien aussi?", en: "And the Orsay museum, is that good too?" },
            { speaker: "Éric", fr: "J'adore! Les impressionnistes sont extraordinaires.", en: "I love it! The impressionists are extraordinary." },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "en-to-fr",
          prompt: "Do you have a map of Paris? I'd like to visit the Louvre.",
          reference: "Avez-vous un plan de Paris? Je voudrais visiter le Louvre.",
          hint: "un plan = a map (of a city); visiter = to visit",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "The Louvre is in which arrondissement?", options: ["5th", "1st", "18th", "8th"], correct: 1 },
      { q: "'La Rive Gauche' refers to…", options: ["The Right Bank", "The Left Bank", "The islands", "Montmartre"], correct: 1 },
      { q: "'Le tarif réduit' means…", options: ["The full price", "The reduced price", "Free entry", "The night rate"], correct: 1 },
      { q: "Notre-Dame Cathedral is on…", options: ["Montmartre", "Île de la Cité", "the Left Bank", "the Marais"], correct: 1 },
      { q: "How do you say 'Have you already visited…?'", options: ["Tu visites déjà?", "Tu es déjà allé à…?", "Tu veux aller à…?", "Tu connais…?"], correct: 1 },
      { q: "'Chef-d'œuvre' means…", options: ["guided tour", "masterpiece", "temporary exhibition", "entrance ticket"], correct: 1 },
    ],
  },
};

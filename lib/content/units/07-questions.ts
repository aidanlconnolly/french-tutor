import type { Unit } from "../types";

export const UNIT_QUESTIONS: Unit = {
  slug: "questions",
  stage: 2,
  order: 7,
  icon: "❓",
  title: "Asking questions",
  tagline: "Qui, quoi, où, quand, pourquoi, comment, est-ce que.",
  lessons: [
    {
      slug: "questions-formation",
      title: "Forming questions in French",
      estMinutes: 9,
      pages: [
        {
          type: "intro",
          heading: "Three ways to ask a question",
          body: [
            "French has three question structures: <strong>1. Intonation</strong> — same as a statement, just raise your voice: <em>Vous parlez anglais?↗</em>. Most common in informal speech.",
            "<strong>2. Est-ce que</strong> — add 'est-ce que' at the start: <em>Est-ce que vous parlez anglais?</em> No word order change needed. Very common and polite.",
            "<strong>3. Inversion</strong> — flip verb and subject: <em>Parlez-vous anglais?</em> Most formal. Required in official writing and very polished speech.",
          ],
          keyPoint: "Informal: raise your voice. Neutral: est-ce que + normal order. Formal: invert verb-subject.",
        },
        {
          type: "vocab",
          heading: "Question words",
          items: [
            { fr: "qui", en: "who", note: "Qui est là? Who's there?" },
            { fr: "que / quoi", en: "what", note: "que before verb; quoi after preposition or alone" },
            { fr: "où", en: "where", note: "Où est la gare? Where is the station?" },
            { fr: "quand", en: "when", note: "Quand est-ce que tu pars? When do you leave?" },
            { fr: "pourquoi", en: "why", note: "Pourquoi tu pleures? Why are you crying?" },
            { fr: "comment", en: "how", note: "Comment allez-vous? How are you?" },
            { fr: "combien (de)", en: "how much / how many", note: "Combien coûte ça? How much does this cost?" },
            { fr: "quel / quelle", en: "which / what (adj)", note: "agrees with noun: quel train / quelle heure" },
          ],
        },
        {
          type: "vocab",
          heading: "Question patterns",
          items: [
            { fr: "Est-ce qu'il parle anglais?", en: "Does he speak English?", note: "est-ce que → est-ce qu' before vowel" },
            { fr: "Où est-ce que vous habitez?", en: "Where do you live?", note: "question word + est-ce que" },
            { fr: "Combien ça coûte?", en: "How much does that cost?", note: "intonation question" },
            { fr: "Quel est votre nom?", en: "What is your name? (formal)", note: "quel agrees with nom (m)" },
            { fr: "Quelle heure est-il?", en: "What time is it?", note: "quelle agrees with heure (f)" },
            { fr: "Il y a quoi à faire ici?", en: "What is there to do here?", note: "casual / spoken" },
          ],
        },
        {
          type: "dialogue",
          heading: "Asking for information",
          setup: "At the tourist office.",
          lines: [
            { speaker: "You", fr: "Bonjour. Où est-ce que je peux acheter un ticket de métro?", en: "Hello. Where can I buy a metro ticket?" },
            { speaker: "Agent", fr: "Il y a une station à deux minutes d'ici.", en: "There's a station two minutes from here." },
            { speaker: "You", fr: "Combien coûte un ticket?", en: "How much does a ticket cost?" },
            { speaker: "Agent", fr: "Deux euros vingt.", en: "Two euros twenty." },
            { speaker: "You", fr: "Merci beaucoup! À quelle heure ferme le musée?", en: "Thank you! What time does the museum close?" },
            { speaker: "Agent", fr: "À dix-huit heures.", en: "At six o'clock." },
          ],
        },
        {
          type: "orderWords",
          heading: "Reorder the question",
          items: [
            { tokens: ["Est-ce", "que", "vous", "parlez", "anglais?"], en: "Do you speak English?" },
            { tokens: ["Où", "est", "la", "gare?"], en: "Where is the station?" },
            { tokens: ["Combien", "de", "frères", "avez-vous?"], en: "How many brothers do you have?" },
            { tokens: ["Pourquoi", "est-ce", "qu'il", "est", "en", "retard?"], en: "Why is he late?" },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "en-to-fr",
          prompt: "What time is it? And where is the nearest café?",
          reference: "Quelle heure est-il? Et où est le café le plus proche?",
          hint: "nearest = le plus proche; use inversion for the first question",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "'Comment' means…", options: ["when", "why", "how", "who"], correct: 2 },
      { q: "'Quel' vs 'quelle' — what determines which to use?", options: ["Formality", "Gender of the noun it modifies", "Whether it's a question", "Number"], correct: 1 },
      { q: "Est-ce que becomes est-ce qu' before…", options: ["a consonant", "a vowel sound", "a question word", "a plural noun"], correct: 1 },
      { q: "'Combien coûte ça?' is an example of…", options: ["Inversion", "est-ce que", "Intonation question", "Rhetorical question"], correct: 2 },
      { q: "'Où est-ce que vous habitez?' means…", options: ["Where do you live?", "Who do you live with?", "When do you arrive?", "Why do you live here?"], correct: 0 },
      { q: "In formal French, questions are formed by…", options: ["Raising intonation", "Adding est-ce que", "Inverting verb and subject pronoun", "Adding non?"], correct: 2 },
    ],
  },
};

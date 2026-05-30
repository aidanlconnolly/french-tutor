import type { Unit } from "../types";

export const UNIT_VOUS_FORMEL: Unit = {
  slug: "vous-formel",
  stage: 6,
  order: 27,
  icon: "🤝",
  title: "Formal (vous) deep dive",
  tagline: "Je vous en prie, s'il vous plaît, l'impératif poli.",
  lessons: [
    {
      slug: "vous-formel-main",
      title: "Mastering the formal register",
      estMinutes: 9,
      pages: [
        {
          type: "intro",
          heading: "Tu vs vous — the social calculus",
          body: [
            "French has two ways to say 'you': <strong>tu</strong> (informal, singular) and <strong>vous</strong> (formal singular, or any plural). Choosing wrong can offend or seem overly cold.",
            "Use <strong>vous</strong> with: strangers, older people, authority figures, shop/restaurant staff, in professional settings. Use <strong>tu</strong> with: friends, family, children, peers your own age in casual settings, pets.",
            "When unsure, default to <em>vous</em>. The shift to <em>tu</em> (<em>tutoyer</em>) usually happens when the other person invites it: <em>On peut se tutoyer?</em> (Shall we use 'tu'?). Until then, stay with <em>vous</em>.",
          ],
          keyPoint: "Default to vous with adults you don't know. Wait to be invited to tutoyer (use 'tu').",
        },
        {
          type: "vocab",
          heading: "Formal phrases",
          items: [
            { fr: "Je vous en prie.", en: "You're welcome / Please, go ahead (formal)" },
            { fr: "Pourriez-vous…?", en: "Could you…? (very polite)", note: "conditional of pouvoir" },
            { fr: "Auriez-vous…?", en: "Would you have…? (very polite)" },
            { fr: "Veuillez…", en: "Please / Kindly… (formal imperative)", note: "Veuillez patienter = Please wait" },
            { fr: "Excusez-moi de vous déranger.", en: "Sorry to bother you." },
            { fr: "Je vous remercie.", en: "I thank you. (formal)" },
            { fr: "Enchanté de faire votre connaissance.", en: "Delighted to make your acquaintance." },
            { fr: "Bonne journée, monsieur/madame.", en: "Have a good day, sir/ma'am." },
          ],
        },
        {
          type: "tip",
          heading: "The polite imperative",
          body: "To give polite instructions, use the vous form without the pronoun: <em>Asseyez-vous</em> (Sit down), <em>Patientez</em> (Wait), <em>Suivez-moi</em> (Follow me). For very formal written or spoken requests, <strong>Veuillez + infinitive</strong> is the politest form: <em>Veuillez patienter</em> (Kindly wait).",
          example: { fr: "Veuillez vous asseoir. Je reviens tout de suite.", en: "Please have a seat. I'll be right back." },
        },
        {
          type: "dialogue",
          heading: "A formal exchange",
          lines: [
            { speaker: "Receptionist", fr: "Bonjour madame. Que puis-je faire pour vous?", en: "Hello ma'am. What can I do for you?" },
            { speaker: "You", fr: "Bonjour. Pourriez-vous m'indiquer où se trouve le bureau de M. Dubois?", en: "Hello. Could you tell me where Mr. Dubois's office is?" },
            { speaker: "Receptionist", fr: "Bien sûr. Veuillez prendre l'ascenseur jusqu'au troisième étage.", en: "Of course. Please take the lift to the third floor." },
            { speaker: "You", fr: "Je vous remercie beaucoup.", en: "Thank you very much." },
            { speaker: "Receptionist", fr: "Je vous en prie. Bonne journée!", en: "You're welcome. Have a good day!" },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "en-to-fr",
          prompt: "Excuse me, could you help me, please?",
          reference: "Excusez-moi, pourriez-vous m'aider, s'il vous plaît?",
          hint: "pourriez-vous = could you (polite conditional); m'aider = help me",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "When meeting an older stranger, you use…", options: ["tu", "vous", "either is fine", "il"], correct: 1 },
      { q: "'Je vous en prie' means…", options: ["I beg you", "You're welcome / Go ahead", "I pray", "Please wait"], correct: 1 },
      { q: "'Pourriez-vous…?' is the … form of pouvoir.", options: ["present", "future", "conditional (polite)", "imperative"], correct: 2 },
      { q: "'Tutoyer' someone means…", options: ["To address them as vous", "To address them as tu", "To greet them formally", "To introduce them"], correct: 1 },
      { q: "'Veuillez patienter' means…", options: ["You waited", "Please wait (formal)", "I'm waiting", "Wait for me"], correct: 1 },
      { q: "When in doubt about tu/vous, you should…", options: ["Use tu", "Use vous", "Avoid pronouns", "Ask their age"], correct: 1 },
    ],
  },
};

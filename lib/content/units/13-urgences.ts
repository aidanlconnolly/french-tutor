import type { Unit } from "../types";

export const UNIT_URGENCES: Unit = {
  slug: "urgences",
  stage: 3,
  order: 13,
  icon: "🆘",
  title: "Emergencies & help",
  tagline: "Pharmacie, urgences, au secours, pouvez-vous m'aider?",
  lessons: [
    {
      slug: "urgences-main",
      title: "Getting help when you need it",
      estMinutes: 8,
      pages: [
        {
          type: "intro",
          heading: "Emergency numbers in France",
          body: [
            "France's main emergency numbers: <strong>15</strong> (SAMU — medical), <strong>17</strong> (Police), <strong>18</strong> (Pompiers — fire), <strong>112</strong> (EU universal emergency). 112 works from any phone including no-credit mobiles.",
            "For minor medical issues, the first stop should be a <em>pharmacie</em> (pharmacy). French pharmacists are highly trained and can advise on many conditions without needing a doctor. Look for the green cross sign.",
            "Emergency rooms (<em>les urgences</em>) are in public hospitals. You don't need insurance to be treated — you may receive a bill later. Bring your passport. European EHIC cardholders get coverage; US visitors should claim via travel insurance.",
          ],
          tip: {
            label: "Pharmacie first",
            body: "French pharmacists can diagnose and treat many common issues (cuts, infections, minor illnesses). They'll direct you to a doctor if needed. This saves hours compared to going straight to urgences.",
          },
        },
        {
          type: "vocab",
          heading: "Emergency vocabulary",
          items: [
            { fr: "Au secours!", en: "Help!" },
            { fr: "Appelez le SAMU / la police!", en: "Call emergency medical / the police!" },
            { fr: "J'ai besoin d'aide.", en: "I need help." },
            { fr: "Pouvez-vous m'aider?", en: "Can you help me?" },
            { fr: "C'est urgent.", en: "It's urgent." },
            { fr: "la pharmacie", en: "the pharmacy" },
            { fr: "les urgences", en: "the emergency room / A&E" },
            { fr: "l'hôpital", en: "the hospital" },
            { fr: "le médecin", en: "the doctor" },
            { fr: "Je suis malade.", en: "I am sick." },
            { fr: "J'ai mal à…", en: "I have pain in… / My … hurts", note: "J'ai mal à la tête = I have a headache" },
            { fr: "Je suis allergique à…", en: "I am allergic to…" },
          ],
        },
        {
          type: "vocab",
          heading: "Body parts (for pain descriptions)",
          items: [
            { fr: "la tête", en: "the head", note: "J'ai mal à la tête = headache" },
            { fr: "le ventre / l'estomac", en: "the stomach / belly" },
            { fr: "le bras", en: "the arm" },
            { fr: "la jambe", en: "the leg" },
            { fr: "le dos", en: "the back" },
            { fr: "la gorge", en: "the throat" },
            { fr: "la poitrine", en: "the chest" },
            { fr: "les dents", en: "the teeth", note: "J'ai mal aux dents = toothache" },
          ],
        },
        {
          type: "dialogue",
          heading: "At the pharmacy",
          lines: [
            { speaker: "You", fr: "Bonjour. J'ai mal à la gorge et de la fièvre.", en: "Hello. I have a sore throat and a fever." },
            { speaker: "Pharmacist", fr: "Depuis quand?", en: "Since when?" },
            { speaker: "You", fr: "Depuis hier soir.", en: "Since last night." },
            { speaker: "Pharmacist", fr: "Vous êtes allergique à un médicament?", en: "Are you allergic to any medication?" },
            { speaker: "You", fr: "Non, pas que je sache.", en: "No, not that I know of." },
            { speaker: "Pharmacist", fr: "Voilà du paracétamol et un spray pour la gorge.", en: "Here is some paracetamol and a throat spray." },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "en-to-fr",
          prompt: "Help! I need a doctor. My friend is sick.",
          reference: "Au secours! J'ai besoin d'un médecin. Mon ami est malade.",
          hint: "d'un = de + un (after besoin de); malade = sick",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "The French medical emergency number is…", options: ["17", "18", "15", "112"], correct: 2 },
      { q: "'J'ai mal à la tête' means…", options: ["My throat hurts", "I have a headache", "I'm sick", "I need a doctor"], correct: 1 },
      { q: "For minor issues in France, the first stop should be…", options: ["the hospital", "the pharmacy", "the police", "the embassy"], correct: 1 },
      { q: "'Au secours!' means…", options: ["Excuse me!", "Help!", "Watch out!", "Stop!"], correct: 1 },
      { q: "'Je suis allergique à…' means…", options: ["I like…", "I am allergic to…", "I need…", "I am afraid of…"], correct: 1 },
      { q: "How do you say 'Call the police!'?", options: ["Appelez la police!", "Allez à la police!", "La police est là?", "Aidez la police!"], correct: 0 },
    ],
  },
};

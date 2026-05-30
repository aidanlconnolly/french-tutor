import type { Unit } from "../types";

export const UNIT_RECLAMATIONS: Unit = {
  slug: "reclamations",
  stage: 6,
  order: 28,
  icon: "📣",
  title: "Complaints & returns",
  tagline: "Je voudrais un remboursement — escalation polie.",
  lessons: [
    {
      slug: "reclamations-main",
      title: "Complaining politely in French",
      estMinutes: 8,
      pages: [
        {
          type: "intro",
          heading: "The art of the French complaint",
          body: [
            "French complaint culture values calm, polite firmness — not aggression. Raising your voice or making a scene is counterproductive. Stay courteous but clear.",
            "Avoid the American-style 'I demand to speak to your manager.' This reads as aggressive in France. Instead, explain the problem politely and ask for a solution: <em>Il y a un problème… que peut-on faire?</em>",
            "Useful framing: start with <em>Excusez-moi</em>, describe the issue factually, and use the conditional (<em>je voudrais</em>) for requests. The conditional softens demands into polite requests.",
          ],
          tip: {
            label: "Calm beats loud",
            body: "French service staff respond far better to polite firmness than to anger. A calm 'Ce n'est pas ce que j'ai commandé' will get a faster fix than an angry outburst.",
          },
        },
        {
          type: "vocab",
          heading: "Complaint vocabulary",
          items: [
            { fr: "Il y a un problème.", en: "There is a problem." },
            { fr: "Ce n'est pas ce que j'ai commandé.", en: "This isn't what I ordered." },
            { fr: "Ça ne marche pas / ne fonctionne pas.", en: "It doesn't work." },
            { fr: "C'est cassé / abîmé.", en: "It's broken / damaged." },
            { fr: "Je voudrais un remboursement.", en: "I'd like a refund." },
            { fr: "Je voudrais échanger ceci.", en: "I'd like to exchange this." },
            { fr: "Pourrais-je parler au responsable?", en: "Could I speak with the manager? (polite)" },
            { fr: "Que peut-on faire?", en: "What can be done?" },
            { fr: "Ce n'est pas normal.", en: "This isn't acceptable/right." },
            { fr: "le reçu / le ticket de caisse", en: "the receipt", note: "needed for returns" },
          ],
        },
        {
          type: "dialogue",
          heading: "Returning a faulty item",
          lines: [
            { speaker: "You", fr: "Bonjour. J'ai acheté ce parapluie hier, mais il est déjà cassé.", en: "Hello. I bought this umbrella yesterday, but it's already broken." },
            { speaker: "Clerk", fr: "Je suis désolé. Vous avez le reçu?", en: "I'm sorry. Do you have the receipt?" },
            { speaker: "You", fr: "Oui, le voici. Je voudrais un remboursement, s'il vous plaît.", en: "Yes, here it is. I'd like a refund, please." },
            { speaker: "Clerk", fr: "Bien sûr. Je vous rembourse tout de suite.", en: "Of course. I'll refund you right away." },
            { speaker: "You", fr: "Merci beaucoup pour votre compréhension.", en: "Thank you very much for your understanding." },
          ],
        },
        {
          type: "multipleChoice",
          heading: "Complaint check",
          questions: [
            {
              q: "The best way to complain in France is…",
              options: ["Loudly and firmly", "Calm, polite, but clear", "Demand the manager immediately", "Threaten a bad review"],
              correct: 1,
              fb: "French service culture rewards calm politeness. Aggression backfires.",
            },
            {
              q: "'Je voudrais un remboursement' means…",
              options: ["I want to complain", "I'd like a refund", "I'd like to exchange", "I want a discount"],
              correct: 1,
              fb: "remboursement = refund. The conditional 'je voudrais' keeps it polite.",
            },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "en-to-fr",
          prompt: "Excuse me, this isn't what I ordered. Could you change it, please?",
          reference: "Excusez-moi, ce n'est pas ce que j'ai commandé. Pourriez-vous le changer, s'il vous plaît?",
          hint: "j'ai commandé = I ordered; pourriez-vous = could you (polite)",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "The French prefer complaints that are…", options: ["Loud and assertive", "Calm and polite but firm", "Written only", "Made via the manager only"], correct: 1 },
      { q: "'Un remboursement' means…", options: ["an exchange", "a discount", "a refund", "a receipt"], correct: 2 },
      { q: "'Ça ne fonctionne pas' means…", options: ["It's the wrong size", "It doesn't work", "It's expensive", "It's not mine"], correct: 1 },
      { q: "For a return, you usually need…", options: ["nothing", "the receipt (le reçu)", "your passport", "a manager's approval"], correct: 1 },
      { q: "'Pourrais-je parler au responsable?' is…", options: ["A polite way to ask for the manager", "An aggressive demand", "A way to order food", "A complaint about staff"], correct: 0 },
      { q: "The conditional 'je voudrais' is used to…", options: ["Express anger", "Soften a request into politeness", "Indicate the past", "Form a question"], correct: 1 },
    ],
  },
};

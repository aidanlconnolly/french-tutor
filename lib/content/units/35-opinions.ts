import type { Unit } from "../types";

export const UNIT_OPINIONS: Unit = {
  slug: "opinions",
  stage: 8,
  order: 35,
  icon: "🗣️",
  title: "Opinions & debate",
  tagline: "Selon moi, je suis d'accord, cependant, débattre.",
  lessons: [
    {
      slug: "opinions-main",
      title: "Expressing opinions & debating",
      estMinutes: 10,
      pages: [
        {
          type: "intro",
          heading: "Debate is a French pastime",
          body: [
            "The French enjoy a good <em>débat</em>. Discussing politics, philosophy, food, and culture — often with strong opinions — is a social pleasure, not a faux pas. Disagreement is fine as long as it's articulate.",
            "Key opinion phrases: <em>Selon moi / À mon avis</em> (in my opinion), <em>Je pense que / Je crois que</em> (I think that), <em>Je trouve que</em> (I find that). For agreement: <em>Je suis d'accord</em>; disagreement: <em>Je ne suis pas d'accord / Je ne pense pas</em>.",
            "Note: verbs of opinion in the negative or interrogative often trigger the subjunctive: <em>Je ne pense pas qu'il ait raison</em> (I don't think he's right). But in the affirmative, they take the indicative: <em>Je pense qu'il a raison.</em>",
          ],
          keyPoint: "Affirmative opinion (je pense que) → indicative. Negative/doubtful (je ne pense pas que) → subjunctive.",
        },
        {
          type: "vocab",
          heading: "Expressing opinions",
          items: [
            { fr: "À mon avis / Selon moi", en: "In my opinion" },
            { fr: "Je pense que / Je crois que", en: "I think that / I believe that" },
            { fr: "Je trouve que", en: "I find that" },
            { fr: "Il me semble que", en: "It seems to me that" },
            { fr: "Je suis d'accord (avec toi).", en: "I agree (with you)." },
            { fr: "Je ne suis pas d'accord.", en: "I disagree." },
            { fr: "Tu as raison / tort.", en: "You're right / wrong." },
            { fr: "Ça dépend.", en: "It depends." },
            { fr: "Exactement! / Tout à fait!", en: "Exactly! / Absolutely!" },
          ],
        },
        {
          type: "vocab",
          heading: "Debating & nuance",
          items: [
            { fr: "cependant / pourtant", en: "however / yet" },
            { fr: "d'une part… d'autre part", en: "on one hand… on the other hand" },
            { fr: "en revanche / par contre", en: "on the other hand / by contrast" },
            { fr: "d'ailleurs", en: "besides / moreover" },
            { fr: "au contraire", en: "on the contrary" },
            { fr: "c'est-à-dire", en: "that is to say / i.e." },
            { fr: "en fait", en: "in fact / actually" },
            { fr: "en conclusion / pour conclure", en: "in conclusion" },
          ],
        },
        {
          type: "dialogue",
          heading: "A friendly debate",
          lines: [
            { speaker: "Marc", fr: "À mon avis, Paris est la plus belle ville du monde.", en: "In my opinion, Paris is the most beautiful city in the world." },
            { speaker: "You", fr: "Je suis d'accord, mais je trouve qu'elle est trop touristique.", en: "I agree, but I find it's too touristy." },
            { speaker: "Marc", fr: "C'est vrai. Cependant, il y a des quartiers calmes et authentiques.", en: "That's true. However, there are quiet, authentic neighborhoods." },
            { speaker: "You", fr: "Exactement. D'ailleurs, j'adore le Marais le matin, quand il n'y a personne.", en: "Exactly. Besides, I love the Marais in the morning, when there's no one around." },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "en-to-fr",
          prompt: "In my opinion, you're right. However, I think it depends.",
          reference: "À mon avis, tu as raison. Cependant, je pense que ça dépend.",
          hint: "à mon avis = in my opinion; cependant = however; ça dépend = it depends",
        },
        {
          type: "translate",
          heading: "Final challenge",
          direction: "en-to-fr",
          prompt: "I don't think that he's right. On the other hand, I understand his point of view.",
          reference: "Je ne pense pas qu'il ait raison. En revanche, je comprends son point de vue.",
          hint: "negative opinion → subjunctive 'qu'il ait raison'; en revanche = on the other hand",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "'À mon avis' means…", options: ["I agree", "In my opinion", "On the contrary", "It depends"], correct: 1 },
      { q: "After 'Je ne pense pas que…' the verb is in the…", options: ["indicative", "subjunctive", "conditional", "future"], correct: 1 },
      { q: "'Je suis d'accord' means…", options: ["I disagree", "I agree", "I'm confused", "I'm in charge"], correct: 1 },
      { q: "'Cependant' is closest to…", options: ["because", "however", "therefore", "for example"], correct: 1 },
      { q: "'Tu as tort' means…", options: ["You're right", "You're wrong", "You're late", "You're tired"], correct: 1 },
      { q: "'Je pense qu'il a raison' (affirmative) uses…", options: ["the subjunctive", "the indicative", "the conditional", "the imperative"], correct: 1 },
      { q: "'En revanche' means…", options: ["in revenge", "on the other hand / by contrast", "in conclusion", "moreover"], correct: 1 },
      { q: "'D'une part… d'autre part' is used to…", options: ["agree strongly", "present two sides of an argument", "end a conversation", "ask a question"], correct: 1 },
    ],
  },
};

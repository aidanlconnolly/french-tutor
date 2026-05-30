import type { Unit } from "../types";

export const UNIT_AIMER_VOULOIR: Unit = {
  slug: "aimer-vouloir",
  stage: 2,
  order: 8,
  icon: "❤️",
  title: "Likes & wants",
  tagline: "J'aime, je voudrais, préférer, savoir vs connaître.",
  lessons: [
    {
      slug: "aimer-vouloir-main",
      title: "Expressing likes, dislikes & desires",
      estMinutes: 10,
      pages: [
        {
          type: "intro",
          heading: "Aimer — the most nuanced verb in French",
          body: [
            "<em>Aimer</em> means both 'to like' and 'to love'. Context matters: <em>J'aime le chocolat</em> (I like chocolate) vs <em>Je t'aime</em> (I love you). To soften it to just 'like' in personal contexts, use <em>j'aime bien</em>.",
            "For desires and polite requests, <em>vouloir</em> (to want) is essential. <strong>Je voudrais</strong> (I would like) is the conditional of vouloir — much more polite than <em>je veux</em> (I want). Always use <em>je voudrais</em> in shops and restaurants.",
            "<em>Préférer</em> (to prefer) takes a direct object or infinitive. The -er verbs with an é-e vowel change in the stem for all but nous/vous: je préfère, tu préfères, but nous préférons.",
          ],
          keyPoint: "j'aime bien = I like. J'aime = I like / I love. Je voudrais (not 'je veux') when asking politely.",
        },
        {
          type: "vocab",
          heading: "Likes, dislikes & preferences",
          items: [
            { fr: "J'aime (bien) le fromage.", en: "I (really) like cheese.", note: "bien softens 'love' to 'like'" },
            { fr: "J'adore les croissants.", en: "I love croissants.", note: "adorer = to love (things)" },
            { fr: "Je n'aime pas les épinards.", en: "I don't like spinach." },
            { fr: "Je déteste les embouteillages.", en: "I hate traffic jams." },
            { fr: "Je préfère le café au thé.", en: "I prefer coffee to tea.", note: "au = à + le" },
            { fr: "Ça me plaît.", en: "I like it. (it pleases me)" },
            { fr: "Je voudrais un café, s'il vous plaît.", en: "I'd like a coffee, please." },
            { fr: "Je veux + infinitive", en: "I want to…", note: "Less polite; reserve for informal" },
          ],
        },
        {
          type: "vocab",
          heading: "Savoir vs connaître — two verbs for 'to know'",
          intro: "This distinction trips up English speakers. Savoir = know a fact / know how to. Connaître = be acquainted with a person, place, or work.",
          items: [
            { fr: "Je sais parler français.", en: "I know how to speak French.", note: "savoir + infinitive = know how to" },
            { fr: "Je sais que Paris est en France.", en: "I know that Paris is in France.", note: "savoir + que = know a fact" },
            { fr: "Je connais Paris.", en: "I know Paris (I've been there).", note: "connaître + place/person" },
            { fr: "Tu connais Marie?", en: "Do you know Marie?", note: "connaître + person" },
            { fr: "Je ne sais pas.", en: "I don't know. (a fact)", note: "most common usage" },
          ],
        },
        {
          type: "dialogue",
          heading: "Talking about preferences",
          lines: [
            { speaker: "Camille", fr: "Tu aimes le vin?", en: "Do you like wine?" },
            { speaker: "You", fr: "J'aime bien le vin rouge. Et toi?", en: "I quite like red wine. And you?" },
            { speaker: "Camille", fr: "Je préfère le rosé. Tu connais le Provence rosé?", en: "I prefer rosé. Do you know Provence rosé?" },
            { speaker: "You", fr: "Non, je ne connais pas. Mais je voudrais essayer!", en: "No, I don't know it. But I'd like to try!" },
          ],
        },
        {
          type: "multipleChoice",
          heading: "Savoir or connaître?",
          questions: [
            {
              q: "Which verb for 'I know how to cook'?",
              options: ["Je connais cuisiner.", "Je sais cuisiner.", "Je veux cuisiner.", "Je préfère cuisiner."],
              correct: 1,
              fb: "'Savoir + infinitive' = know how to. 'Je sais cuisiner' = I know how to cook.",
            },
            {
              q: "Which is more polite in a restaurant?",
              options: ["Je veux un café.", "Je voudrais un café.", "Donne-moi un café.", "Un café."],
              correct: 1,
              fb: "'Je voudrais' (conditional = polite) is the standard register for orders. 'Je veux' is blunt.",
            },
            {
              q: "'Je connais Marie' means…",
              options: ["I know that Marie is here", "I know who Marie is / I'm acquainted with Marie", "I know how to find Marie", "I love Marie"],
              correct: 1,
              fb: "'Connaître' = be acquainted with. 'Je connais Marie' = I know Marie (personally).",
            },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "en-to-fr",
          prompt: "I love Paris. Do you know a good restaurant near here?",
          reference: "J'adore Paris. Tu connais un bon restaurant près d'ici?",
          hint: "adorer for love of a place; connaître for being acquainted with",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "'Je t'aime' vs 'Je t'aime bien' — the difference?", options: ["I love you vs I like you", "Same meaning", "I know you vs I like you", "Formal vs informal"], correct: 0 },
      { q: "For a polite order in a café, you say…", options: ["Je veux un café.", "Je voudrais un café.", "J'ai besoin un café.", "Donne-moi un café."], correct: 1 },
      { q: "'Je sais' is used for…", options: ["Being acquainted with someone", "Knowing a fact or skill", "Wanting something", "Preferring something"], correct: 1 },
      { q: "'Je connais Paris' means…", options: ["I know the map of Paris", "I've been to / am familiar with Paris", "I can navigate Paris", "I know everything about Paris"], correct: 1 },
      { q: "'Préférer' — what changes in the stem for je/tu/il?", options: ["Nothing", "é → è", "e → é", "e is dropped"], correct: 1 },
      { q: "'Je déteste' means…", options: ["I love", "I prefer", "I hate", "I miss"], correct: 2 },
    ],
  },
};

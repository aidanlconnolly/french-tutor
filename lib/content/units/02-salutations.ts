import type { Unit } from "../types";

export const UNIT_SALUTATIONS: Unit = {
  slug: "salutations",
  stage: 1,
  order: 2,
  icon: "👋",
  title: "Greetings & politeness",
  tagline: "Bonjour, bonsoir, salut — and when to use which.",
  badge: "core",
  lessons: [
    {
      slug: "salutations-basics",
      title: "Hello, goodbye & basic courtesy",
      estMinutes: 8,
      pages: [
        {
          type: "intro",
          heading: "Bonjour is everything",
          body: [
            "In France, not saying <em>bonjour</em> when entering a shop, café, or any space is considered rude — more than you might expect. Before asking for anything, always greet. This applies to bakeries, pharmacies, restaurant servers, and shopkeepers.",
            "<em>Bonjour</em> (good day) is the universal safe greeting until late afternoon, when <em>bonsoir</em> (good evening) takes over. <em>Salut</em> is informal — fine with friends, awkward with a stranger.",
            "The formal/informal split runs through all of French. <em>Vous</em> (you, formal) vs <em>tu</em> (you, informal) affects greetings, requests — everything. When in doubt with adults you don't know: <em>vous</em>.",
          ],
          tip: {
            label: "The Paris rule",
            body: "Say 'Bonjour' before anything else — before ordering coffee, before asking a question, before saying 'Parlez-vous anglais?' Getting this right makes a visible difference in how Parisians respond.",
          },
        },
        {
          type: "vocab",
          heading: "Essential greetings",
          items: [
            { fr: "Bonjour", en: "Hello / Good day", note: "Use until ~6 pm. Always first." },
            { fr: "Bonsoir", en: "Good evening", note: "From late afternoon onward." },
            { fr: "Salut", en: "Hi / Bye (informal)", note: "Friends and peers only." },
            { fr: "Bonne nuit", en: "Good night", note: "Only when leaving for bed — not a greeting." },
            { fr: "Au revoir", en: "Goodbye", note: "Standard. Formal contexts." },
            { fr: "À bientôt", en: "See you soon", note: "Friendly goodbye." },
            { fr: "À plus tard / À plus", en: "See you later", note: "'À plus' is very informal." },
            { fr: "Ciao", en: "Bye (very informal)", note: "Borrowed from Italian. Common among young people." },
          ],
        },
        {
          type: "vocab",
          heading: "Politeness essentials",
          items: [
            { fr: "S'il vous plaît", en: "Please (formal)", note: "Use with vous — strangers, shopkeepers." },
            { fr: "S'il te plaît", en: "Please (informal)", note: "Use with tu — friends, family." },
            { fr: "Merci", en: "Thank you", note: "Universally safe." },
            { fr: "Merci beaucoup", en: "Thank you very much", note: "" },
            { fr: "De rien", en: "You're welcome", note: "Casual. Also: 'avec plaisir' (more warm)." },
            { fr: "Je vous en prie", en: "You're welcome (formal)", note: "More polite than 'de rien'." },
            { fr: "Excusez-moi", en: "Excuse me (formal)", note: "To get someone's attention." },
            { fr: "Pardon", en: "Sorry / Excuse me", note: "When bumping into someone." },
          ],
        },
        {
          type: "dialogue",
          heading: "At the bakery",
          setup: "You walk into a boulangerie. The baker looks up.",
          lines: [
            { speaker: "You", fr: "Bonjour, madame.", en: "Hello, ma'am." },
            { speaker: "Baker", fr: "Bonjour! Je vous aide?", en: "Hello! Can I help you?" },
            { speaker: "You", fr: "Oui, une baguette, s'il vous plaît.", en: "Yes, a baguette, please." },
            { speaker: "Baker", fr: "Voilà. C'est tout?", en: "Here you go. Is that all?" },
            { speaker: "You", fr: "C'est tout, merci.", en: "That's all, thank you." },
            { speaker: "Baker", fr: "Bonne journée!", en: "Have a good day!" },
            { speaker: "You", fr: "Merci, vous aussi!", en: "Thank you, you too!" },
          ],
        },
        {
          type: "multipleChoice",
          heading: "When to say what",
          questions: [
            {
              q: "You walk into a pharmacy at 3 pm. What do you say first?",
              options: ["Salut!", "Je voudrais…", "Bonjour!", "Au revoir"],
              correct: 2,
              fb: "Always 'Bonjour' first. In France, starting a transaction without a greeting is considered abrupt.",
            },
            {
              q: "Your friend texts you. You want to say 'bye'. Which is right?",
              options: ["Au revoir", "Bonne nuit", "Salut!", "Bonjour"],
              correct: 2,
              fb: "'Salut' doubles as both 'hi' and 'bye' in informal contexts.",
            },
            {
              q: "'De rien' means…",
              options: ["Please", "Sorry", "You're welcome", "Thank you"],
              correct: 2,
              fb: "'De rien' = 'It's nothing / You're welcome'. The more polite formal version is 'je vous en prie'.",
            },
          ],
        },
      ],
    },
    {
      slug: "salutations-howru",
      title: "How are you? & small introductions",
      estMinutes: 7,
      pages: [
        {
          type: "vocab",
          heading: "Asking how someone is",
          items: [
            { fr: "Comment allez-vous?", en: "How are you? (formal)", note: "Literal: 'How do you go?'" },
            { fr: "Comment vas-tu?", en: "How are you? (informal)", note: "" },
            { fr: "Ça va?", en: "How's it going? (informal)", note: "Very common. Literally 'it goes?'" },
            { fr: "Ça va (bien), merci.", en: "I'm fine, thanks.", note: "Standard positive reply." },
            { fr: "Très bien, merci.", en: "Very well, thank you.", note: "Polite positive reply." },
            { fr: "Pas mal.", en: "Not bad.", note: "Neutral — common honest answer." },
            { fr: "Comme ci, comme ça.", en: "So-so.", note: "When things are middling." },
            { fr: "Et vous? / Et toi?", en: "And you? (formal/informal)", note: "Always ask back." },
          ],
        },
        {
          type: "vocab",
          heading: "Introducing yourself",
          items: [
            { fr: "Je m'appelle…", en: "My name is…", note: "Literally 'I call myself…'" },
            { fr: "Je suis…", en: "I am…", note: "For nationality/profession" },
            { fr: "Je suis américain/e.", en: "I'm American.", note: "Add -e for feminine." },
            { fr: "J'habite à Paris.", en: "I live in Paris.", note: "" },
            { fr: "Enchanté/e.", en: "Nice to meet you.", note: "Add -e if you're female." },
            { fr: "Ravi/e de vous rencontrer.", en: "Delighted to meet you (formal).", note: "" },
          ],
        },
        {
          type: "dialogue",
          heading: "Meeting someone",
          setup: "At a Paris dinner party — a new acquaintance approaches.",
          lines: [
            { speaker: "Hélène", fr: "Bonsoir! Je m'appelle Hélène. Et vous?", en: "Good evening! My name is Hélène. And you?" },
            { speaker: "You", fr: "Bonsoir. Je m'appelle [your name]. Enchanté/e.", en: "Good evening. My name is [your name]. Nice to meet you." },
            { speaker: "Hélène", fr: "Comment allez-vous?", en: "How are you?" },
            { speaker: "You", fr: "Très bien, merci. Et vous?", en: "Very well, thank you. And you?" },
            { speaker: "Hélène", fr: "Ça va bien. Vous êtes américain?", en: "I'm fine. Are you American?" },
            { speaker: "You", fr: "Oui, je suis américain. J'habite à New York.", en: "Yes, I'm American. I live in New York." },
          ],
        },
        {
          type: "orderWords",
          heading: "Build the sentence",
          intro: "Put the words in the right order.",
          items: [
            { tokens: ["Je", "m'appelle", "Marie."], en: "My name is Marie." },
            { tokens: ["Comment", "allez-vous?"], en: "How are you? (formal)" },
            { tokens: ["Très", "bien,", "merci."], en: "Very well, thank you." },
            { tokens: ["Je", "suis", "américain."], en: "I am American." },
          ],
        },
        {
          type: "translate",
          heading: "Try it yourself",
          direction: "en-to-fr",
          prompt: "Good evening! My name is Jean. Nice to meet you.",
          reference: "Bonsoir! Je m'appelle Jean. Enchanté.",
          hint: "Start with 'Bonsoir!' then 'Je m'appelle…' then 'Enchanté.'",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      {
        q: "What should you say when entering a shop in France?",
        options: ["Excusez-moi", "Bonjour", "Salut", "Merci"],
        correct: 1,
      },
      {
        q: "'Bonsoir' is used…",
        options: ["In the morning", "With close friends", "From late afternoon onward", "Only at night before sleep"],
        correct: 2,
      },
      {
        q: "'Ça va?' means…",
        options: ["Goodbye", "Thank you", "How's it going?", "Excuse me"],
        correct: 2,
      },
      {
        q: "The polite/formal version of 'you're welcome' is…",
        options: ["De rien", "Merci", "Je vous en prie", "Enchanté"],
        correct: 2,
      },
      {
        q: "'Enchanté/e' means…",
        options: ["I am happy", "Nice to meet you", "Good evening", "I understand"],
        correct: 1,
      },
      {
        q: "'Je m'appelle' literally means…",
        options: ["I am called", "I call myself", "My name is (idiomatic)", "I speak"],
        correct: 1,
      },
      {
        q: "'Pardon' is used when…",
        options: ["You want to say thank you", "You bump into someone or need to pass", "You say goodbye", "You don't understand"],
        correct: 1,
      },
      {
        q: "'Salut' is appropriate with…",
        options: ["A shopkeeper", "A police officer", "A friend your own age", "Your doctor"],
        correct: 2,
      },
    ],
  },
};

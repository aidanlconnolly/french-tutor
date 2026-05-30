import type { Unit } from "../types";

export const UNIT_MODE_STYLE: Unit = {
  slug: "mode-style",
  stage: 7,
  order: 31,
  icon: "👗",
  title: "Fashion & style",
  tagline: "La mode, les soldes, les grandes marques, chic.",
  lessons: [
    {
      slug: "mode-style-main",
      title: "Talking about fashion & style",
      estMinutes: 8,
      pages: [
        {
          type: "intro",
          heading: "Paris — the capital of fashion",
          body: [
            "Paris is one of the world's fashion capitals, home to <em>haute couture</em> and the great houses: Chanel, Dior, Louis Vuitton, Hermès, Saint Laurent. <em>La Fashion Week</em> twice a year draws the global industry.",
            "French style values understatement and quality over flashy logos — the ideal is <em>chic</em> and <em>élégant</em> rather than ostentatious. The phrase <em>bien habillé</em> (well dressed) is high praise.",
            "Vocabulary for clothes, colors, and describing style is useful for shopping and small talk. The verb <em>porter</em> = to wear; <em>s'habiller</em> = to get dressed.",
          ],
        },
        {
          type: "vocab",
          heading: "Clothing vocabulary",
          items: [
            { fr: "les vêtements", en: "clothes" },
            { fr: "une chemise / un chemisier", en: "a shirt / a blouse" },
            { fr: "un pantalon", en: "trousers (singular in French!)" },
            { fr: "une robe / une jupe", en: "a dress / a skirt" },
            { fr: "une veste / un manteau", en: "a jacket / a coat" },
            { fr: "des chaussures", en: "shoes" },
            { fr: "une écharpe / un foulard", en: "a scarf (winter) / a silk scarf" },
            { fr: "un chapeau", en: "a hat" },
            { fr: "porter", en: "to wear" },
            { fr: "s'habiller", en: "to get dressed / to dress" },
          ],
        },
        {
          type: "vocab",
          heading: "Style & describing",
          items: [
            { fr: "chic / élégant/e", en: "chic / elegant" },
            { fr: "à la mode / tendance", en: "fashionable / trendy" },
            { fr: "démodé/e", en: "out of fashion / dated" },
            { fr: "Ça te va bien!", en: "That suits you!", note: "common compliment" },
            { fr: "C'est élégant.", en: "It's elegant." },
            { fr: "une marque", en: "a brand" },
            { fr: "les grandes marques", en: "the big designer brands" },
            { fr: "les soldes", en: "the sales" },
            { fr: "bien habillé/e", en: "well dressed" },
          ],
        },
        {
          type: "dialogue",
          heading: "Shopping for clothes",
          lines: [
            { speaker: "Friend", fr: "Cette robe est superbe! Ça te va très bien.", en: "This dress is gorgeous! It really suits you." },
            { speaker: "You", fr: "Tu trouves? Elle n'est pas trop chère?", en: "You think so? Isn't it too expensive?" },
            { speaker: "Friend", fr: "C'est les soldes, il y a moins trente pour cent.", en: "It's the sales, there's thirty percent off." },
            { speaker: "You", fr: "Alors je la prends! C'est élégant et à la mode.", en: "Then I'll take it! It's elegant and fashionable." },
          ],
        },
        {
          type: "translate",
          heading: "Translate",
          direction: "en-to-fr",
          prompt: "I love this jacket. It's very elegant and it suits you well.",
          reference: "J'adore cette veste. Elle est très élégante et elle te va bien.",
          hint: "te va bien = suits you well; élégante agrees with veste (f)",
        },
      ],
    },
  ],
  checkpoint: {
    passingPct: 80,
    questions: [
      { q: "'Un pantalon' in French is…", options: ["plural like English 'trousers'", "singular", "always feminine", "a type of shoe"], correct: 1 },
      { q: "'Ça te va bien!' means…", options: ["You go well", "That suits you!", "It's cheap", "Go that way"], correct: 1 },
      { q: "'Porter' means…", options: ["to carry only", "to wear", "to buy", "to remove"], correct: 1 },
      { q: "French style ideals favor…", options: ["Flashy logos", "Understated chic and quality", "Bright colors", "Matching everything"], correct: 1 },
      { q: "'Démodé' means…", options: ["fashionable", "out of fashion / dated", "expensive", "elegant"], correct: 1 },
      { q: "'Les grandes marques' refers to…", options: ["large sizes", "the big designer brands", "department stores", "the sales"], correct: 1 },
    ],
  },
};

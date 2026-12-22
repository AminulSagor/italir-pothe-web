import type { BlogPost } from "@/types/blog/blog.type";

const DATES = { publishedAt: "2026-12-22", updatedAt: "2026-12-22" };

/** Vocabulary and grammar practice in short lessons. */
export const PRACTICE_POSTS: BlogPost[] = [
  {
    ...DATES,
    slug: "italian-restaurant-words-bangla",
    title: "রেস্টুরেন্টে কাজের ইতালিয়ান: শব্দ ও বাক্য",
    seoTitle: "রেস্টুরেন্টে কাজের ইতালিয়ান শব্দ ও বাক্য, বাংলা উচ্চারণসহ",
    description:
      "ইতালির রেস্টুরেন্টে কাজের দরকারি ইতালিয়ান শব্দ ও বাক্য: রান্নাঘর, শেফের নির্দেশ, ওয়েটার, কাস্টমার, বাংলা উচ্চারণ ও অর্থসহ।",
    category: "language",
    icon: "restaurant",
    coverText: "In cucina",
    intro:
      "রেস্টুরেন্টে সবাই তাড়াতাড়ি কথা বলে, আর একই শব্দ বারবার আসে। এই লেখার শব্দগুলো জানলে প্রথম দিনেই শেফের বেশির ভাগ কথা ধরতে পারবেন।",
    blocks: [
      { type: "heading", text: "কে কোন কাজ করে" },
      {
        type: "table",
        head: ["ইতালিয়ান", "উচ্চারণ", "বাংলা"],
        rows: [
          ["Cuoco", "কুয়োকো", "রাঁধুনি"],
          ["Aiuto cuoco", "আইয়ুতো কুয়োকো", "সহকারী রাঁধুনি"],
          ["Lavapiatti", "লাভাপিয়াত্তি", "থালাবাসন ধোয়ার কর্মী"],
          ["Cameriere", "কামেরিয়েরে", "ওয়েটার"],
          ["Pizzaiolo", "পিৎসায়োলো", "পিৎজা বানান যিনি"],
        ],
      },
      { type: "heading", text: "রান্নাঘরের জিনিস" },
      {
        type: "table",
        head: ["ইতালিয়ান", "উচ্চারণ", "বাংলা"],
        rows: [
          ["Il coltello", "ইল কোলতেল্লো", "ছুরি"],
          ["La pentola", "লা পেন্তোলা", "হাঁড়ি"],
          ["La padella", "লা পাদেল্লা", "ফ্রাই প্যান"],
          ["Il tagliere", "ইল তালিয়েরে", "কাটার বোর্ড"],
          ["Il forno", "ইল ফোর্নো", "ওভেন"],
          ["Il frigorifero", "ইল ফ্রিগোরিফেরো", "ফ্রিজ"],
          ["Il piatto", "ইল পিয়াত্তো", "প্লেট"],
          ["Il bicchiere", "ইল বিক্কিয়েরে", "গ্লাস"],
        ],
      },
      { type: "heading", text: "শেফ যা বলবেন" },
      {
        type: "table",
        head: ["ইতালিয়ান", "উচ্চারণ", "বাংলা"],
        rows: [
          ["Taglia le cipolle", "তালিয়া লে চিপোল্লে", "পেঁয়াজ কাটো"],
          ["Lava l’insalata", "লাভা লিনসালাতা", "সালাদ ধোও"],
          ["Metti l’acqua a bollire", "মেত্তি লাক্কুয়া আ বোল্লিরে", "পানি ফুটতে দাও"],
          ["Porta i piatti", "পোর্তা ই পিয়াত্তি", "প্লেটগুলো আনো"],
          ["Pulisci il tavolo", "পুলিশি ইল তাভোলো", "টেবিল পরিষ্কার করো"],
          ["Butta la spazzatura", "বুত্তা লা স্পাৎসাতুরা", "ময়লা ফেলো"],
          ["Sbrigati!", "জব্রিগাতি", "তাড়াতাড়ি করো!"],
        ],
      },
      { type: "heading", text: "আপনি যা বলবেন" },
      {
        type: "table",
        head: ["ইতালিয়ান", "উচ্চারণ", "বাংলা"],
        rows: [
          ["Subito!", "সুবিতো", "এখনই করছি!"],
          ["È pronto", "এ প্রন্তো", "তৈরি হয়ে গেছে"],
          ["È finito il pane", "এ ফিনিতো ইল পানে", "রুটি শেষ"],
          ["Dove metto questo?", "দোভে মেত্তো কুয়েস্তো", "এটা কোথায় রাখব?"],
          ["Mi sono tagliato", "মি সোনো তালিয়াতো", "আমার হাত কেটে গেছে (মেয়ে হলে tagliata)"],
        ],
      },
      { type: "promo", offer: "app" },
      { type: "heading", text: "নিরাপত্তার শব্দ, আগে শিখুন" },
      {
        type: "table",
        head: ["ইতালিয়ান", "উচ্চারণ", "বাংলা"],
        rows: [
          ["Attenzione, scotta!", "আত্তেনৎসিয়োনে, স্কত্তা", "সাবধান, গরম!"],
          ["Dietro!", "দিয়েত্রো", "পেছনে আছি!"],
          ["Pavimento bagnato", "পাভিমেন্তো বানিয়াতো", "মেঝে ভেজা"],
          ["Uscita di emergenza", "উশিতা দি এমের্জেনৎসা", "জরুরি বের হওয়ার পথ"],
        ],
      },
      { type: "heading", text: "কাস্টমারের সাথে" },
      {
        type: "table",
        head: ["ইতালিয়ান", "উচ্চারণ", "বাংলা"],
        rows: [
          ["Avete prenotato?", "আভেতে প্রেনোতাতো", "আপনারা বুকিং দিয়েছেন?"],
          ["Quanti siete?", "কুয়ান্তি সিয়েতে", "আপনারা কয়জন?"],
          ["Cosa desidera?", "কোজা দেজিদেরা", "আপনি কী নেবেন?"],
          ["Da bere?", "দা বেরে", "পানীয় কী দেব?"],
          ["Ecco il conto", "এক্কো ইল কন্তো", "এই যে বিল"],
          ["Buon appetito!", "বুয়ন আপ্পেতিতো", "মজা করে খান!"],
        ],
      },
      { type: "heading", text: "খাবার ও অ্যালার্জি" },
      {
        type: "table",
        head: ["ইতালিয়ান", "উচ্চারণ", "বাংলা"],
        rows: [
          ["Il pollo", "ইল পল্লো", "মুরগি"],
          ["Il manzo", "ইল মানজো", "গরুর মাংস"],
          ["Il maiale", "ইল মাইয়ালে", "শূকরের মাংস"],
          ["Il pesce", "ইল পেশে", "মাছ"],
          ["Le uova", "লে উয়োভা", "ডিম"],
          ["Le noci", "লে নোচি", "আখরোট"],
          ["Il latte", "ইল লাত্তে", "দুধ"],
        ],
      },
      {
        type: "note",
        title: "“Sono allergico” শুনলে শেফকে জানান",
        text: "কাস্টমার যদি বলেন Sono allergico alle noci (আখরোটে আমার অ্যালার্জি), নিজে আন্দাজে উত্তর দেবেন না। সাথে সাথে শেফকে বলুন।",
      },
    ],
    faq: [
      {
        question: "রেস্টুরেন্টে কাজের জন্য কতটুকু ইতালিয়ান লাগে?",
        answer:
          "রান্নাঘর বা থালাবাসন ধোয়ার কাজ অল্প ভাষায় শুরু করা যায়। ওয়েটার হতে চাইলে A2-র কাছাকাছি লাগে।",
      },
      {
        question: "শেফ তাড়াতাড়ি বললে কী বলব?",
        answer:
          "বলুন: Scusi chef, può ripetere? (মাফ করবেন শেফ, আবার বলবেন?)",
      },
    ],
    sources: [],
    offer: "app",
  },
  {
    ...DATES,
    slug: "italian-numbers-1-to-100-bangla",
    title: "ইতালিয়ান সংখ্যা ১ থেকে ১০০, উচ্চারণসহ",
    seoTitle: "ইতালিয়ান সংখ্যা ১ থেকে ১০০ বাংলা উচ্চারণসহ",
    description:
      "ইতালিয়ান সংখ্যা ১ থেকে ১০০ বাংলা উচ্চারণসহ, ২১-এর পর সংখ্যা বানানোর সহজ নিয়ম, আর দাম, সময়, বয়স ও ফোন নম্বর বলার উপায়।",
    category: "language",
    icon: "numbers",
    coverText: "Uno, due, tre",
    intro:
      "দাম, সময়, বেতন আর ফোন নম্বর, সবখানেই সংখ্যা লাগে। ভালো খবর হলো, ১০০টা সংখ্যা মুখস্থ করতে হয় না। ১ থেকে ২০ আর আটটা দশকের নাম জানলেই বাকিটা নিজে বানানো যায়।",
    blocks: [
      { type: "heading", text: "১ থেকে ১০" },
      {
        type: "table",
        head: ["সংখ্যা", "ইতালিয়ান", "উচ্চারণ"],
        rows: [
          ["১", "uno", "উনো"],
          ["২", "due", "দুয়ে"],
          ["৩", "tre", "ত্রে"],
          ["৪", "quattro", "কুয়াত্ত্রো"],
          ["৫", "cinque", "চিঙ্কুয়ে"],
          ["৬", "sei", "সেই"],
          ["৭", "sette", "সেত্তে"],
          ["৮", "otto", "অত্তো"],
          ["৯", "nove", "নোভে"],
          ["১০", "dieci", "দিয়েচি"],
        ],
      },
      { type: "heading", text: "১১ থেকে ২০" },
      {
        type: "table",
        head: ["সংখ্যা", "ইতালিয়ান", "উচ্চারণ"],
        rows: [
          ["১১", "undici", "উন্দিচি"],
          ["১২", "dodici", "দোদিচি"],
          ["১৩", "tredici", "ত্রেদিচি"],
          ["১৪", "quattordici", "কুয়াত্তোর্দিচি"],
          ["১৫", "quindici", "কুইন্দিচি"],
          ["১৬", "sedici", "সেদিচি"],
          ["১৭", "diciassette", "দিচাসসেত্তে"],
          ["১৮", "diciotto", "দিচত্তো"],
          ["১৯", "diciannove", "দিচান্নোভে"],
          ["২০", "venti", "ভেন্তি"],
        ],
      },
      { type: "heading", text: "দশকের নাম" },
      {
        type: "table",
        head: ["সংখ্যা", "ইতালিয়ান", "উচ্চারণ"],
        rows: [
          ["৩০", "trenta", "ত্রেন্তা"],
          ["৪০", "quaranta", "কুয়ারান্তা"],
          ["৫০", "cinquanta", "চিঙ্কুয়ান্তা"],
          ["৬০", "sessanta", "সেসসান্তা"],
          ["৭০", "settanta", "সেত্তান্তা"],
          ["৮০", "ottanta", "অত্তান্তা"],
          ["৯০", "novanta", "নোভান্তা"],
          ["১০০", "cento", "চেন্তো"],
        ],
      },
      { type: "heading", text: "২১ থেকে ৯৯ বানানোর ৩টি নিয়ম" },
      {
        type: "list",
        ordered: true,
        items: [
          "**দশক + সংখ্যা জুড়ে দিন:** venti + due = **ventidue** (২২)।",
          "**১ আর ৮ হলে দশকের শেষ অক্ষর পড়ে যায়:** venti + uno = **ventuno** (২১), venti + otto = **ventotto** (২৮)।",
          "**৩ হলে শেষে টান চিহ্ন বসে:** **ventitré** (২৩)।",
        ],
      },
      { type: "promo", offer: "pdf" },
      { type: "heading", text: "২০ থেকে ৯৯, পুরো তালিকা" },
      {
        type: "list",
        items: [
          "**২০-২৯:** ২০ venti, ২১ ventuno, ২২ ventidue, ২৩ ventitré, ২৪ ventiquattro, ২৫ venticinque, ২৬ ventisei, ২৭ ventisette, ২৮ ventotto, ২৯ ventinove",
          "**৩০-৩৯:** ৩০ trenta, ৩১ trentuno, ৩২ trentadue, ৩৩ trentatré, ৩৪ trentaquattro, ৩৫ trentacinque, ৩৬ trentasei, ৩৭ trentasette, ৩৮ trentotto, ৩৯ trentanove",
          "**৪০-৪৯:** ৪০ quaranta, ৪১ quarantuno, ৪২ quarantadue, ৪৩ quarantatré, ৪৪ quarantaquattro, ৪৫ quarantacinque, ৪৬ quarantasei, ৪৭ quarantasette, ৪৮ quarantotto, ৪৯ quarantanove",
          "**৫০-৫৯:** ৫০ cinquanta, ৫১ cinquantuno, ৫২ cinquantadue, ৫৩ cinquantatré, ৫৪ cinquantaquattro, ৫৫ cinquantacinque, ৫৬ cinquantasei, ৫৭ cinquantasette, ৫৮ cinquantotto, ৫৯ cinquantanove",
          "**৬০-৬৯:** ৬০ sessanta, ৬১ sessantuno, ৬২ sessantadue, ৬৩ sessantatré, ৬৪ sessantaquattro, ৬৫ sessantacinque, ৬৬ sessantasei, ৬৭ sessantasette, ৬৮ sessantotto, ৬৯ sessantanove",
          "**৭০-৭৯:** ৭০ settanta, ৭১ settantuno, ৭২ settantadue, ৭৩ settantatré, ৭৪ settantaquattro, ৭৫ settantacinque, ৭৬ settantasei, ৭৭ settantasette, ৭৮ settantotto, ৭৯ settantanove",
          "**৮০-৮৯:** ৮০ ottanta, ৮১ ottantuno, ৮২ ottantadue, ৮৩ ottantatré, ৮৪ ottantaquattro, ৮৫ ottantacinque, ৮৬ ottantasei, ৮৭ ottantasette, ৮৮ ottantotto, ৮৯ ottantanove",
          "**৯০-৯৯:** ৯০ novanta, ৯১ novantuno, ৯২ novantadue, ৯৩ novantatré, ৯৪ novantaquattro, ৯৫ novantacinque, ৯৬ novantasei, ৯৭ novantasette, ৯৮ novantotto, ৯৯ novantanove",
        ],
      },
      { type: "heading", text: "প্রতিদিন কোথায় লাগে" },
      {
        type: "table",
        head: ["ইতালিয়ান", "বাংলা"],
        rows: [
          ["Costa dodici euro e cinquanta", "দাম ১২ ইউরো ৫০ সেন্ট"],
          ["Sono le otto e trenta", "এখন সাড়ে আটটা"],
          ["È l’una", "এখন একটা বাজে"],
          ["Ho ventotto anni", "আমার বয়স ২৮"],
          ["Il mio numero è tre, cinque, uno...", "আমার নম্বর তিন, পাঁচ, এক..."],
        ],
      },
      {
        type: "note",
        title: "১২.৫০ লেখা হয় ১২,৫০",
        text: "ইতালিতে দশমিকের জায়গায় কমা, আর হাজারের জায়গায় ডট বসে। যেমন 1.250,50 ইউরো মানে এক হাজার দুই শ পঞ্চাশ ইউরো পঞ্চাশ সেন্ট।",
      },
      { type: "heading", text: "যে জোড়াগুলো গুলিয়ে যায়" },
      {
        type: "list",
        items: [
          "**sei** (৬) আর **sette** (৭)।",
          "**sessanta** (৬০) আর **settanta** (৭০)। একটায় “স”, অন্যটায় “ত”।",
          "**dodici** (১২) আর **due** (২)। দাম শুনলে আবার জিজ্ঞেস করুন।",
        ],
      },
      { type: "heading", text: "৫ মিনিটের অনুশীলন" },
      {
        type: "paragraph",
        text: "রাস্তায় বাসের নম্বর, দোকানে দাম আর ঘড়ির সময় দেখলেই মনে মনে ইতালিয়ানে বলুন। এক সপ্তাহ করলেই সংখ্যা মুখে চলে আসবে।",
      },
    ],
    faq: [
      {
        question: "ইতালিয়ানে ০ আর ১০০০ কী?",
        answer:
          "০ হলো zero (জেরো), ১০০০ হলো mille (মিল্লে)। দুই হাজার বলতে duemila (দুয়েমিলা)।",
      },
      {
        question: "২১টি বই কীভাবে বলব?",
        answer: "ventuno libri। জিনিসের সামনে সংখ্যাটা সাধারণত বদলায় না, শুধু ১-এর জায়গায় un বা una হয়।",
      },
    ],
    sources: [],
    offer: "book",
  },
  {
    ...DATES,
    slug: "essere-avere-bangla",
    title: "Essere আর Avere: ইতালিয়ানের দুই প্রধান ক্রিয়া সহজ বাংলায়",
    seoTitle: "Essere ও Avere সহজ বাংলায়: রূপ, ব্যবহার ও অনুশীলন",
    description:
      "ইতালিয়ান ক্রিয়া essere আর avere সহজ বাংলায়: সব রূপ, কখন কোনটা, অতীত কালে ব্যবহার, সাধারণ ভুল আর উত্তরসহ অনুশীলন।",
    category: "language",
    icon: "verbs",
    coverText: "Essere e avere",
    intro:
      "ইতালিয়ানে প্রায় প্রতিটি কথায় এই দুই ক্রিয়ার একটা থাকে। essere মানে হওয়া, avere মানে থাকা। এই দুটো শিখলে নিজের পরিচয়, বয়স, অসুখ আর গতকালের কথা, সব বলা যায়।",
    blocks: [
      { type: "heading", text: "বর্তমান কালের রূপ" },
      {
        type: "table",
        head: ["কে", "essere", "avere"],
        rows: [
          ["io (আমি)", "sono (সোনো)", "ho (ও)"],
          ["tu (তুমি)", "sei (সেই)", "hai (আই)"],
          ["lui, lei, Lei (সে, আপনি)", "è (এ)", "ha (আ)"],
          ["noi (আমরা)", "siamo (সিয়ামো)", "abbiamo (আব্বিয়ামো)"],
          ["voi (তোমরা)", "siete (সিয়েতে)", "avete (আভেতে)"],
          ["loro (তারা)", "sono (সোনো)", "hanno (আন্নো)"],
        ],
      },
      {
        type: "note",
        title: "H লেখা হয়, পড়া হয় না",
        text: "ho, hai, ha, hanno-তে H-এর কোনো শব্দ নেই। কিন্তু লেখার সময় বাদ দিলে অর্থ বদলে যায়: ha (আছে) আর a (-তে)।",
      },
      { type: "heading", text: "Essere কখন" },
      {
        type: "table",
        head: ["কী বলতে", "উদাহরণ", "বাংলা"],
        rows: [
          ["পরিচয়", "Sono Karim", "আমি করিম"],
          ["দেশ", "Sono bangladese", "আমি বাংলাদেশি"],
          ["পেশা", "Sono cuoco", "আমি রাঁধুনি"],
          ["অবস্থা", "Siamo stanchi", "আমরা ক্লান্ত"],
          ["কোথায়", "Il bagno è a destra", "বাথরুম ডান দিকে"],
        ],
      },
      { type: "heading", text: "Avere কখন" },
      {
        type: "table",
        head: ["কী বলতে", "উদাহরণ", "বাংলা"],
        rows: [
          ["কিছু থাকা", "Ho una macchina", "আমার গাড়ি আছে"],
          ["পরিবার", "Ho due figli", "আমার দুই সন্তান"],
          ["বয়স", "Ho trenta anni", "আমার বয়স ৩০"],
          ["ক্ষুধা, পিপাসা", "Ho fame, ho sete", "ক্ষুধা লেগেছে, পিপাসা লেগেছে"],
          ["দরকার", "Ho bisogno di aiuto", "আমার সাহায্য দরকার"],
          ["ব্যথা", "Ho mal di testa", "আমার মাথাব্যথা"],
        ],
      },
      { type: "promo", offer: "pdf" },
      { type: "heading", text: "না বলা আর প্রশ্ন করা" },
      {
        type: "list",
        items: [
          "**না বলতে** ক্রিয়ার আগে non: **Non sono italiano** (আমি ইতালিয়ান নই), **Non ho tempo** (আমার সময় নেই)।",
          "**প্রশ্ন করতে** শুধু সুর উপরে তুলুন: **Hai il permesso?** (তোমার পেরমেসো আছে?)",
        ],
      },
      { type: "heading", text: "অতীত কালেও এই দুটো লাগে" },
      {
        type: "paragraph",
        text: "“করেছি, গিয়েছি” বলতে passato prossimo লাগে। সেখানে essere বা avere সামনে বসে।",
      },
      {
        type: "table",
        head: ["কোনটা", "কখন", "উদাহরণ"],
        rows: [
          ["avere", "বেশির ভাগ ক্রিয়ায়", "Ho lavorato (কাজ করেছি), Ho mangiato (খেয়েছি)"],
          ["essere", "যাওয়া-আসা, থাকা, জন্ম", "Sono andato (গিয়েছি), Sono arrivato (পৌঁছেছি)"],
        ],
      },
      {
        type: "paragraph",
        text: "essere-র সাথে মেয়ে হলে শেষে **a** হয়: **Sono andata**। avere-র সাথে সাধারণত বদলায় না।",
      },
      { type: "heading", text: "বাংলাভাষীদের ৩টি সাধারণ ভুল" },
      {
        type: "table",
        head: ["ভুল", "ঠিক", "কেন"],
        rows: [
          ["Sono 30 anni", "Ho 30 anni", "বয়স “থাকে”, তাই avere"],
          ["Sono fame", "Ho fame", "ক্ষুধাও avere দিয়ে"],
          ["Io bangladese", "Io sono bangladese", "বাংলায় ক্রিয়া লাগে না, ইতালিয়ানে লাগে"],
        ],
      },
      { type: "heading", text: "নিজে করুন" },
      {
        type: "list",
        ordered: true,
        items: [
          "Noi ___ stanchi. (আমরা ক্লান্ত)",
          "Marco ___ una bicicletta. (মার্কোর একটা সাইকেল আছে)",
          "Tu ___ di Dhaka? (তুমি ঢাকার?)",
          "Loro ___ sete. (তাদের পিপাসা লেগেছে)",
          "Io ___ lavorato ieri. (আমি গতকাল কাজ করেছি)",
        ],
      },
      {
        type: "note",
        title: "উত্তর",
        text: "১. siamo, ২. ha, ৩. sei, ৪. hanno, ৫. ho",
      },
    ],
    faq: [
      {
        question: "Sono দুই জায়গায় কেন?",
        answer:
          "io sono (আমি) আর loro sono (তারা) একই রকম। বাক্যের বাকি অংশ দেখে বোঝা যায় কার কথা।",
      },
      {
        question: "è আর e-র পার্থক্য কী?",
        answer: "è মানে “হয়” বা “আছে”, e মানে “এবং”। টান চিহ্নটাই পার্থক্য।",
      },
    ],
    sources: [],
    offer: "book",
  },
];

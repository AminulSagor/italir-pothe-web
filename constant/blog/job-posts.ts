import type { BlogPost } from "@/types/blog/blog.type";

const DATES = { publishedAt: "2026-12-22", updatedAt: "2026-12-22" };

/** Finding a job and everyday working life in Italy. */
export const JOB_POSTS: BlogPost[] = [
  {
    ...DATES,
    slug: "italian-job-interview-bangla",
    title: "ইতালিয়ানে চাকরির ইন্টারভিউ: ১০টি প্রশ্ন ও উত্তর",
    seoTitle: "ইতালিয়ানে চাকরির ইন্টারভিউ: প্রশ্ন ও উত্তর বাংলা অর্থসহ",
    description:
      "ইতালিতে চাকরির ইন্টারভিউতে (colloquio di lavoro) যে ১০টি প্রশ্ন বেশি হয়, সহজ ইতালিয়ান উত্তর, উচ্চারণ ও বাংলা অর্থসহ।",
    category: "work",
    icon: "interview",
    coverText: "Colloquio di lavoro",
    intro:
      "ইন্টারভিউতে কঠিন ইতালিয়ান লাগে না। প্রশ্নটা বুঝলেন আর ছোট, পরিষ্কার উত্তর দিলেন, এটাই যথেষ্ট। নিচের ১০টি প্রশ্ন আগে থেকে তৈরি রাখলে ভয় অনেক কমে যাবে।",
    blocks: [
      { type: "heading", text: "ঢুকেই যা বলবেন" },
      {
        type: "table",
        head: ["ইতালিয়ান", "উচ্চারণ", "বাংলা"],
        rows: [
          ["Buongiorno, sono Karim", "বুয়নজোর্নো, সোনো করিম", "শুভ দিন, আমি করিম"],
          ["Sono qui per il colloquio", "সোনো কুয়ি পের ইল কল্লোকুইয়ো", "আমি ইন্টারভিউয়ের জন্য এসেছি"],
          ["Piacere", "পিয়াচেরে", "পরিচিত হয়ে ভালো লাগল"],
        ],
      },
      { type: "heading", text: "নিজের সম্পর্কে ৪টি প্রশ্ন" },
      {
        type: "table",
        head: ["প্রশ্ন", "সহজ উত্তর"],
        rows: [
          ["Mi parli di lei. (নিজের কথা বলুন)", "Mi chiamo Karim, ho 28 anni e vengo dal Bangladesh. (আমার নাম করিম, বয়স ২৮, বাংলাদেশ থেকে এসেছি)"],
          ["Da quanto tempo è in Italia? (কত দিন ইতালিতে আছেন?)", "Sono in Italia da un anno. (এক বছর ধরে আছি)"],
          ["Ha i documenti in regola? (কাগজপত্র ঠিক আছে?)", "Sì, ho il permesso di soggiorno. (হ্যাঁ, আমার পেরমেসো আছে)"],
          ["Come parla italiano? (ইতালিয়ান কেমন বলেন?)", "Parlo un po’ e studio ogni giorno. (অল্প বলি, প্রতিদিন পড়ি)"],
        ],
      },
      { type: "heading", text: "কাজ নিয়ে ৪টি প্রশ্ন" },
      {
        type: "table",
        head: ["প্রশ্ন", "সহজ উত্তর"],
        rows: [
          ["Che esperienza ha? (কী অভিজ্ঞতা আছে?)", "Ho lavorato due anni in cucina. (দুই বছর রান্নাঘরে কাজ করেছি)"],
          ["Perché vuole lavorare qui? (এখানে কেন কাজ করতে চান?)", "Mi piace questo lavoro e voglio imparare. (কাজটা ভালো লাগে, শিখতে চাই)"],
          ["Quali sono i suoi punti di forza? (আপনার ভালো দিক কী?)", "Sono puntuale e imparo in fretta. (সময় মেনে চলি, তাড়াতাড়ি শিখি)"],
          ["È disponibile nel fine settimana? (ছুটির দিনে কাজ করতে পারবেন?)", "Sì, sono disponibile anche la domenica. (হ্যাঁ, রবিবারেও পারব)"],
        ],
      },
      { type: "heading", text: "শেষের ২টি প্রশ্ন" },
      {
        type: "table",
        head: ["প্রশ্ন", "সহজ উত্তর"],
        rows: [
          ["Quando può iniziare? (কবে শুরু করতে পারবেন?)", "Posso iniziare subito. (এখনই শুরু করতে পারি)"],
          ["Ha qualche domanda? (কোনো প্রশ্ন আছে?)", "Sì, qual è l’orario di lavoro? (হ্যাঁ, কাজের সময় কখন?)"],
        ],
      },
      { type: "promo", offer: "cv" },
      { type: "heading", text: "আপনি যে ৪টি প্রশ্ন করবেন" },
      {
        type: "table",
        head: ["ইতালিয়ান", "বাংলা"],
        rows: [
          ["Che tipo di contratto è?", "চুক্তিটা কী ধরনের?"],
          ["Quante ore alla settimana?", "সপ্তাহে কত ঘণ্টা?"],
          ["Qual è lo stipendio netto?", "হাতে কত বেতন পাব?"],
          ["C’è un periodo di prova?", "ট্রায়াল সময় আছে কি?"],
        ],
      },
      { type: "heading", text: "প্রশ্ন না বুঝলে" },
      {
        type: "paragraph",
        text: "চুপ করে থাকবেন না, আন্দাজে “Sì”-ও বলবেন না। বলুন: **Scusi, può ripetere più lentamente?** (মাফ করবেন, আরেকটু আস্তে বলবেন?)। এতে নম্বর কমে না, বরং বোঝা যায় আপনি মন দিয়ে শুনছেন।",
      },
      { type: "heading", text: "আগের দিন যা করবেন" },
      {
        type: "list",
        items: [
          "CV-র দুটি কপি, পেরমেসো আর codice fiscale গুছিয়ে রাখুন।",
          "ঠিকানা দেখে রাখুন, ১০ মিনিট আগে পৌঁছান।",
          "১০টি উত্তর জোরে জোরে ৩ বার বলুন, ফোনে রেকর্ড করে শুনুন।",
          "কোম্পানিটা কী করে, এক লাইনে জেনে নিন।",
        ],
      },
      {
        type: "note",
        title: "মুখস্থ নয়, নিজের মতো",
        text: "উপরের উত্তরে নিজের নাম, বয়স, কাজ আর সময় বসিয়ে নিন। যা সত্যি নয়, তা বলবেন না। প্রথম দিনেই ধরা পড়ে।",
      },
    ],
    faq: [
      {
        question: "ইতালিয়ান কম জানলে কি ইন্টারভিউ দেওয়া যায়?",
        answer:
          "যায়। ক্লিনিং, রান্নাঘর বা কৃষির কাজে ছোট বাক্যেই চলে। আপনি যে শিখছেন, সেটা বলুন।",
      },
      {
        question: "ইন্টারভিউতে tu বলব, নাকি Lei?",
        answer: "সব সময় Lei (আপনি) বলুন। এতে সম্মান বোঝায়।",
      },
    ],
    sources: [],
    offer: "app",
  },
  {
    ...DATES,
    slug: "lettera-di-presentazione-bangla",
    title: "ইতালির চাকরির আবেদনের চিঠি: নমুনা ও নিয়ম",
    seoTitle: "Lettera di Presentazione: চাকরির চিঠির নমুনা, বাংলা অর্থসহ",
    description:
      "ইতালির চাকরির জন্য Lettera di Presentazione কীভাবে লিখবেন: ৪টি অংশ, তৈরি নমুনা, বাংলা অর্থ আর CV-র সাথে পাঠানোর ইমেইল।",
    category: "work",
    icon: "letter",
    coverText: "Lettera di presentazione",
    intro:
      "CV বলে আপনি কী করেছেন। Lettera di presentazione বলে কেন আপনাকে নেওয়া উচিত। আধা পৃষ্ঠার এই চিঠি অনেকেই দেন না, তাই দিলে আপনি আলাদা চোখে পড়েন।",
    blocks: [
      { type: "heading", text: "চিঠিতে ৪টি অংশ থাকে" },
      {
        type: "list",
        ordered: true,
        items: [
          "**শুরু:** কাকে লিখছেন, কোন কাজের জন্য।",
          "**অভিজ্ঞতা:** ওই কাজের সাথে মেলে এমন ১-২টি অভিজ্ঞতা।",
          "**কেন আপনি:** আপনার ২-৩টি ভালো দিক।",
          "**শেষ:** কথা বলার সুযোগ চাওয়া, ধন্যবাদ আর নাম।",
        ],
      },
      { type: "heading", text: "নমুনা: রেস্টুরেন্টের কাজ" },
      {
        type: "table",
        head: ["ইতালিয়ান", "বাংলা অর্থ"],
        rows: [
          ["Gentile Responsabile,", "সম্মানিত দায়িত্বপ্রাপ্ত ব্যক্তি,"],
          ["mi chiamo [nome] e vorrei candidarmi come aiuto cuoco.", "আমার নাম [নাম], আমি সহকারী রাঁধুনির কাজে আবেদন করতে চাই।"],
          ["Ho lavorato per due anni in un ristorante, dove preparavo gli ingredienti e tenevo pulita la cucina.", "আমি দুই বছর একটি রেস্টুরেন্টে কাজ করেছি। সেখানে উপকরণ তৈরি করতাম আর রান্নাঘর পরিষ্কার রাখতাম।"],
          ["Sono puntuale, lavoro bene in squadra e imparo in fretta.", "আমি সময় মেনে চলি, দলে ভালো কাজ করি আর তাড়াতাড়ি শিখি।"],
          ["Sono disponibile a lavorare la sera e nel fine settimana.", "সন্ধ্যায় আর ছুটির দিনেও কাজ করতে পারি।"],
          ["Sarei felice di incontrarvi per un colloquio.", "ইন্টারভিউতে আপনাদের সাথে দেখা করতে পারলে খুশি হব।"],
          ["Cordiali saluti, [nome e cognome]", "শুভেচ্ছাসহ, [পুরো নাম]"],
        ],
      },
      {
        type: "paragraph",
        text: "[ ] চিহ্নের জায়গায় নিজের তথ্য বসান। অভিজ্ঞতা না মিললে ওই লাইনটা বদলে নিন।",
      },
      { type: "promo", offer: "cv" },
      { type: "heading", text: "অন্য কাজের জন্য যে লাইন বদলাবেন" },
      {
        type: "table",
        head: ["কাজ", "ইতালিয়ান লাইন", "বাংলা"],
        rows: [
          ["ক্লিনিং", "Ho esperienza nella pulizia di uffici e camere.", "অফিস ও রুম পরিষ্কারের অভিজ্ঞতা আছে।"],
          ["গুদাম", "Ho esperienza nel carico e scarico merci.", "মাল ওঠানো-নামানোর অভিজ্ঞতা আছে।"],
          ["দোকান", "Mi piace lavorare con i clienti.", "কাস্টমারের সাথে কাজ করতে ভালো লাগে।"],
          ["কৃষি", "Ho esperienza nella raccolta di frutta e verdura.", "ফল ও সবজি তোলার অভিজ্ঞতা আছে।"],
        ],
      },
      { type: "heading", text: "অভিজ্ঞতা না থাকলে" },
      {
        type: "paragraph",
        text: "মিথ্যা লিখবেন না। লিখুন: **È la mia prima esperienza, ma ho molta voglia di imparare.** (এটা আমার প্রথম কাজ, কিন্তু শেখার খুব ইচ্ছা আছে।)",
      },
      { type: "heading", text: "ইমেইলে কীভাবে পাঠাবেন" },
      {
        type: "list",
        items: [
          "**বিষয়:** Candidatura per aiuto cuoco - [nome e cognome]",
          "**ইমেইলের লেখা:** Buongiorno, in allegato trovate il mio CV e la lettera di presentazione. Cordiali saluti.",
          "**অর্থ:** শুভ দিন, সাথে আমার CV আর আবেদনের চিঠি দিলাম। শুভেচ্ছাসহ।",
          "**ফাইল:** দুটোই PDF করুন, নাম দিন CV_Nome_Cognome।",
        ],
      },
      { type: "heading", text: "যে ৪টি ভুল করবেন না" },
      {
        type: "list",
        items: [
          "এক পৃষ্ঠার বেশি লেখা।",
          "সব কোম্পানিতে একই চিঠি পাঠানো।",
          "CV-র সব কথা আবার লেখা।",
          "অনুবাদ অ্যাপের লেখা না দেখে পাঠানো। ইতালিয়ান জানা কাউকে একবার দেখান।",
        ],
      },
    ],
    faq: [
      {
        question: "Lettera di presentazione কি বাধ্যতামূলক?",
        answer:
          "সব চাকরিতে নয়। বিজ্ঞাপনে চাইলে অবশ্যই দিন। না চাইলেও দিলে ভালো ধারণা তৈরি হয়।",
      },
      {
        question: "এটা কি ভিসার cover letter?",
        answer:
          "না। এটি চাকরির আবেদনের চিঠি। ভিসার চিঠিতে ভ্রমণ বা পড়ার কারণ লেখা হয়, সেটা আলাদা।",
      },
    ],
    sources: [],
    offer: "cv",
  },
  {
    ...DATES,
    slug: "busta-paga-bangla",
    title: "Busta Paga কীভাবে পড়বেন: বেতনের কাগজ সহজ বাংলায়",
    seoTitle: "Busta Paga কীভাবে পড়বেন: Lordo, Netto, INPS, TFR বাংলায়",
    description:
      "ইতালির বেতনের কাগজ busta paga-তে lordo, netto, INPS, IRPEF, TFR, ferie মানে কী, আর কোন ভুলগুলো ধরবেন, সহজ বাংলায়।",
    category: "work",
    icon: "payslip",
    coverText: "Busta paga",
    intro:
      "প্রতি মাসে মালিক আপনাকে বেতনের কাগজ দিতে বাধ্য। এর নাম busta paga বা cedolino। এটা বুঝলে জানবেন বেতন ঠিক আসছে কি না, আর ছুটি কত জমেছে।",
    blocks: [
      { type: "heading", text: "সবচেয়ে দরকারি ৮টি শব্দ" },
      {
        type: "table",
        head: ["ইতালিয়ান", "মানে"],
        rows: [
          ["Lordo", "কাটার আগের বেতন"],
          ["Netto", "হাতে যা পাবেন"],
          ["Competenze", "আপনার পাওনা"],
          ["Trattenute", "যা কাটা হলো"],
          ["INPS", "পেনশন ও সামাজিক সুরক্ষার টাকা"],
          ["IRPEF", "আয়ের ট্যাক্স"],
          ["TFR", "চাকরি ছাড়ার সময়ের জমা টাকা"],
          ["Ferie", "বেতনসহ ছুটি"],
        ],
      },
      { type: "heading", text: "কাগজের তিনটি অংশ" },
      {
        type: "list",
        ordered: true,
        items: [
          "**উপরে:** আপনার নাম, কোম্পানি, চুক্তি (CCNL), লেভেল আর চাকরি শুরুর তারিখ।",
          "**মাঝে:** কত দিন বা ঘণ্টা কাজ, ওভারটাইম (straordinario), ছুটি আর কাটা টাকা।",
          "**নিচে:** মোট lordo, মোট কাটা, শেষে **netto in busta**। এই অঙ্কটাই ব্যাংকে আসার কথা।",
        ],
      },
      { type: "heading", text: "Lordo থেকে Netto কীভাবে হয়" },
      {
        type: "list",
        ordered: true,
        items: [
          "Lordo থেকে আগে INPS কাটে, সাধারণত **৯.১৯%**। ১,৫০০ ইউরো হলে প্রায় ১৩৮ ইউরো।",
          "বাকি টাকার ওপর IRPEF হিসাব হয়। ২০২৬ সালে বছরে ২৮,০০০ ইউরো পর্যন্ত ২৩%।",
          "সেখান থেকে চাকরির ছাড় (detrazioni) বাদ যায়, তাই আসল ট্যাক্স কম হয়।",
          "রেজিওনে আর কমুনের ছোট ট্যাক্স (addizionali) কাটে।",
        ],
      },
      {
        type: "note",
        title: "দুজনের বেতন এক, netto আলাদা কেন",
        text: "পরিবার, ছাড়, কাজের দিন আর শহর অনুযায়ী কাটা টাকা বদলায়। তাই সহকর্মীর সাথে netto না মিললেই ভুল ধরে নেবেন না।",
      },
      { type: "heading", text: "TFR আর Tredicesima" },
      {
        type: "paragraph",
        text: "**TFR** প্রতি মাসে জমে, চাকরি শেষ হলে একসাথে পাওয়া যায়। **Tredicesima** হলো ১৩ নম্বর বেতন, সাধারণত ডিসেম্বরে আসে। কিছু চুক্তিতে ১৪ নম্বর বেতনও (quattordicesima) থাকে।",
      },
      { type: "heading", text: "ছুটির ঘরে কী দেখবেন" },
      {
        type: "table",
        head: ["শব্দ", "মানে"],
        rows: [
          ["Maturate", "জমা হয়েছে"],
          ["Godute", "নেওয়া হয়েছে"],
          ["Residue", "বাকি আছে"],
        ],
      },
      {
        type: "paragraph",
        text: "ইতালির আইনে বছরে কমপক্ষে **৪ সপ্তাহ** বেতনসহ ছুটি পাওনা। পার্ট-টাইম বা বছরের মাঝে শুরু করলে হিসাব সেই অনুপাতে হয়।",
      },
      { type: "promo", offer: "app" },
      { type: "heading", text: "প্রতি মাসে ৫টি জিনিস মিলিয়ে নিন" },
      {
        type: "list",
        ordered: true,
        items: [
          "নাম, codice fiscale আর লেভেল ঠিক আছে কি না।",
          "কাজের দিন ও ঘণ্টা নিজের হিসাবের সাথে মেলে কি না।",
          "ওভারটাইম লেখা আছে কি না।",
          "Netto আর ব্যাংকে আসা টাকা এক কি না।",
          "ছুটির বাকি দিন ঠিক আছে কি না।",
        ],
      },
      { type: "heading", text: "ভুল পেলে যা বলবেন" },
      {
        type: "table",
        head: ["ইতালিয়ান", "বাংলা"],
        rows: [
          ["Non ho ricevuto la busta paga", "আমি বেতনের কাগজ পাইনি"],
          ["Mancano le ore di straordinario", "ওভারটাইমের ঘণ্টা নেই"],
          ["Può controllare, per favore?", "একটু দেখবেন, দয়া করে?"],
        ],
      },
      {
        type: "paragraph",
        text: "মালিক ঠিক না করলে busta paga নিয়ে **sindacato** (শ্রমিক সংগঠন) বা **patronato** অফিসে যান। সব busta paga যত্ন করে রাখুন। পেরমেসো নবায়ন আর পরিবার আনার সময় আয়ের প্রমাণ লাগে।",
      },
    ],
    faq: [
      {
        question: "মালিক busta paga না দিলে কী করব?",
        answer:
          "লিখে চান, যেমন ইমেইল বা WhatsApp-এ। তারপরও না দিলে sindacato বা শ্রম পরিদর্শক অফিসে (Ispettorato del Lavoro) যোগাযোগ করুন।",
      },
      {
        question: "Busta paga-র কিছু টাকা কি হাতে হাতে নেওয়া যায়?",
        answer:
          "ইতালিতে বেতন ব্যাংক বা অন্য প্রমাণ থাকে এমন উপায়ে দিতে হয়, নগদে নয়। কাগজে কম দেখিয়ে বাকিটা হাতে দিলে আপনার পেনশন, TFR আর আয়ের প্রমাণ কমে যায়।",
      },
    ],
    sources: [
      {
        label: "PMI.it: busta paga পড়ার গাইড",
        href: "https://www.pmi.it/impresa/contabilita-e-fisco/9500/come-leggere-la-busta-paga-guida-alle-retribuzioni.html",
      },
      {
        label: "Money.it: lordo থেকে netto, ২০২৬",
        href: "https://www.money.it/Stipendio-come-calcolare-il-netto",
      },
    ],
    offer: "book",
  },
  {
    ...DATES,
    slug: "italy-driving-licence-patente-bangla",
    title: "ইতালির ড্রাইভিং লাইসেন্স (Patente B): বাংলায় পুরো গাইড",
    seoTitle: "ইতালির ড্রাইভিং লাইসেন্স Patente B: নিয়ম, পরীক্ষা ও খরচ",
    description:
      "ইতালির Patente B বাংলায়: বাংলাদেশি লাইসেন্স চলে কি না, থিওরি পরীক্ষা, foglio rosa, বাধ্যতামূলক ক্লাস, খরচ আর দরকারি শব্দ।",
    category: "work",
    icon: "licence",
    coverText: "Patente B",
    intro:
      "ইতালিতে ডেলিভারি, গুদাম, কেয়ার আর শহরের বাইরের অনেক কাজে ড্রাইভিং লাইসেন্স (patente) থাকলে সুবিধা বেশি। পরীক্ষাটা বেশি কঠিন হয় ভাষার কারণে। তাই আগে ভাষা, তারপর নিয়ম।",
    blocks: [
      { type: "heading", text: "বাংলাদেশি লাইসেন্স কি ইতালিতে চলে" },
      {
        type: "paragraph",
        text: "ইতালিতে রেসিডেন্স নেওয়ার পর **সর্বোচ্চ ১ বছর** চালানো যায়, সাথে সরকারি অনুবাদ বা আন্তর্জাতিক পারমিট লাগে। এরপর আর চলে না।",
      },
      {
        type: "paragraph",
        text: "ইতালি আর বাংলাদেশের মধ্যে লাইসেন্স বদলের চুক্তি নেই। তাই বাংলাদেশি লাইসেন্স ইতালিয়ান লাইসেন্সে **বদলানো যায় না**, নতুন করে থিওরি আর চালানোর পরীক্ষা দিতে হয়।",
      },
      {
        type: "note",
        title: "“কনভার্ট করে দেব” শুনলে সাবধান",
        text: "কেউ টাকা নিয়ে বাংলাদেশি লাইসেন্স বদলে দেওয়ার কথা বললে বিশ্বাস করবেন না। নকল লাইসেন্সে জরিমানা আর মামলা দুটোই হতে পারে।",
      },
      { type: "heading", text: "পুরো প্রক্রিয়া" },
      {
        type: "list",
        ordered: true,
        items: [
          "ড্রাইভিং স্কুল (autoscuola) বা নিজে Motorizzazione অফিসে আবেদন। বয়স কমপক্ষে ১৮।",
          "ডাক্তারি পরীক্ষা, ছবি, পরিচয়পত্র আর পেরমেসো।",
          "**থিওরি পরীক্ষা** (esame di teoria)।",
          "পাস করলে **foglio rosa**, অর্থাৎ শেখার অনুমতি, ১২ মাসের।",
          "বাধ্যতামূলক ড্রাইভিং ক্লাস।",
          "**চালানোর পরীক্ষা** (esame di guida), তারপর লাইসেন্স।",
        ],
      },
      { type: "heading", text: "থিওরি পরীক্ষায় কী থাকে" },
      {
        type: "table",
        head: ["বিষয়", "নিয়ম"],
        rows: [
          ["প্রশ্ন", "৩০টি, সত্য না মিথ্যা (vero o falso)"],
          ["সময়", "২০ মিনিট"],
          ["ভুল", "সর্বোচ্চ ৩টি"],
          ["ভাষা", "ইতালিয়ান, বাংলায় দেওয়া যায় না"],
        ],
      },
      { type: "heading", text: "বাধ্যতামূলক ড্রাইভিং ক্লাস" },
      {
        type: "paragraph",
        text: "নতুন নিয়মে ড্রাইভিং স্কুলে বাধ্যতামূলক ক্লাস ৬ থেকে বেড়ে **৮ ঘণ্টা** হয়েছে। সব জায়গায় কবে থেকে কীভাবে চালু, এ নিয়ে সাইটগুলোতে আলাদা তথ্য আছে। তাই ভর্তির সময় স্কুলে জিজ্ঞেস করুন।",
      },
      { type: "promo", offer: "pdf" },
      { type: "heading", text: "যে শব্দগুলো প্রশ্নে বারবার আসে" },
      {
        type: "table",
        head: ["ইতালিয়ান", "বাংলা"],
        rows: [
          ["Divieto", "নিষেধ"],
          ["Obbligo", "বাধ্যতামূলক"],
          ["Precedenza", "আগে যাওয়ার অধিকার"],
          ["Sorpasso", "ওভারটেক"],
          ["Incrocio", "চৌরাস্তা, মোড়"],
          ["Carreggiata", "গাড়ি চলার রাস্তা"],
          ["Corsia", "লেন"],
          ["Semaforo", "ট্রাফিক লাইট"],
          ["Frenare", "ব্রেক করা"],
          ["Sosta", "গাড়ি পার্ক করে রাখা"],
          ["Pedone", "পথচারী"],
          ["Sempre / mai", "সব সময় / কখনো না"],
        ],
      },
      {
        type: "note",
        title: "ছোট শব্দে বড় ভুল",
        text: "প্রশ্নে non (না), solo (শুধু), sempre (সব সময়), anche (ও) থাকলে থামুন। একটা শব্দেই vero হয়ে যায় falso।",
      },
      { type: "heading", text: "কত খরচ হয়" },
      {
        type: "paragraph",
        text: "নিজে আবেদন করলে সরকারি ফি, ডাক্তার আর বাধ্যতামূলক ক্লাস মিলে মোট **প্রায় ৪০০ থেকে ৬৫০ ইউরো** ধরা হয়। ড্রাইভিং স্কুলে শহর আর ক্লাসের সংখ্যা অনুযায়ী আরও বেশি লাগে। ভর্তির আগে লিখিত হিসাব (preventivo) চেয়ে নিন।",
      },
      { type: "heading", text: "৮ সপ্তাহের প্রস্তুতি" },
      {
        type: "list",
        ordered: true,
        items: [
          "**সপ্তাহ ১-২:** রাস্তার শব্দ আর সব চিহ্ন (segnali)।",
          "**সপ্তাহ ৩-৫:** প্রতিদিন একটি অধ্যায় আর ৪০টি প্রশ্ন।",
          "**সপ্তাহ ৬-৭:** প্রতিদিন ২টি পুরো পরীক্ষা, ঘড়ি ধরে।",
          "**সপ্তাহ ৮:** শুধু যে প্রশ্নগুলো ভুল হয়েছে।",
        ],
      },
      {
        type: "paragraph",
        text: "ইতালিয়ান A2-র কাছাকাছি হলে প্রশ্ন বোঝা অনেক সহজ হয়। একদম শুরুতে থাকলে আগে [ভাষার ৬ মাসের পরিকল্পনা](/blog/italian-shikhte-koto-din-lage) দেখুন।",
      },
    ],
    faq: [
      {
        question: "Patente পরীক্ষা কি বাংলায় দেওয়া যায়?",
        answer:
          "না, বাংলায় নেই। তবে বাংলা অর্থ দেখে শব্দ আর নিয়ম শিখে ইতালিয়ানে পরীক্ষা দেওয়া যায়।",
      },
      {
        question: "থিওরিতে কয়টা ভুল করা যায়?",
        answer: "৩০টি প্রশ্নে সর্বোচ্চ ৩টি। ৪টি ভুল হলে ফেল।",
      },
    ],
    sources: [
      {
        label: "ACI: Patente B-র থিওরি পরীক্ষা",
        href: "https://www.lautomobile.aci.it/come-fare-per/esame-di-teoria-della-patente-b-come-si-svolge/",
      },
      {
        label: "Il Portale dell’Automobilista: বিদেশি লাইসেন্স বদলের নিয়ম",
        href: "https://www.ilportaledellautomobilista.it/",
      },
      {
        label: "GuidareInItalia: কোন দেশের লাইসেন্স বদলানো যায়",
        href: "https://guidareinitalia.it/paesi/",
      },
      {
        label: "Ayvens: নিজে আবেদনের খরচ, ২০২৬",
        href: "https://www.ayvens.com/it-it/blog/conducenti/patente-b-da-privatista/",
      },
    ],
    offer: "book",
  },
];

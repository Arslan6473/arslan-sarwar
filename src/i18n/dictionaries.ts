export type Locale = "en" | "ur";

export const locales: { code: Locale; label: string; short: string; dir: "ltr" | "rtl" }[] = [
  { code: "en", label: "English", short: "EN", dir: "ltr" },
  { code: "ur", label: "اردو", short: "اردو", dir: "rtl" },
];

const en = {
  nav: {
    home: "Home",
    projects: "Projects",
    experience: "Experience",
    skills: "Skills",
    about: "About",
    contact: "Contact",
  },
  ui: {
    light: "Switch to light mode",
    dark: "Switch to dark mode",
    language: "Language",
  },
  hero: {
    status: "Open to remote roles worldwide",
    title: ["Building", "AI-Powered", "Full-Stack", "Products"],
    highlight: 1,
    subtitle:
      "Full-stack developer shipping AI products end to end — from LLM integrations, RAG pipelines, and tool-calling agents to scalable APIs and polished frontends with Next.js, NestJS, and FastAPI.",
    explore: "Explore My Work",
    resume: "View Resume",
    connect: "Let's Connect",
    stats: ["Years experience", "AI models integrated", "Orders synced daily", "Ad channels automated"],
  },
  projects: {
    eyebrow: "Real-world Results",
    title: "Featured Projects",
    subtitle: "AI copilots, marketing automation, and e-commerce platforms shipped to real users.",
    tabs: { all: "All", ai: "AI", commerce: "Commerce", platforms: "Platforms" },
    jump: "Jump to case study",
    visit: "Visit Live Site",
    items: {
      clasy: {
        title: "AI Copilot for Educators",
        problem: "Educators spend hours on research, content creation, and non-teaching tasks instead of engaging students.",
        results: [
          "Integrated 10+ AI models (OpenAI, Gemini, Perplexity, Flux, and more) into a single interface.",
          "Added tool calling for image generation, Tavily web search, Wolfram Alpha, vector search, and a code interpreter for multimodal RAG workflows.",
          "Built custom AI Personas from files, text, and links for personalized conversations across models.",
        ],
      },
      alvo: {
        title: "AI Marketing Campaign Platform",
        problem: "Small merchants lack the time and expertise to plan, create, and launch effective ad campaigns.",
        results: [
          "Turns any business link into a complete ad campaign — copy, creative, and audience targeting — across 100+ channels in ~3 minutes.",
          "LLM content generation with Gemini image creatives, Jina Reader scraping, and async Trigger.dev v4 pipelines.",
          "Multilingual (i18n) site with ad launching via the YapIt Ads API and media on DigitalOcean Spaces CDN.",
        ],
      },
      noor: {
        title: "Bilingual Modest Fashion E-Commerce",
        problem: "A modest fashion brand needed an online store serving English and Arabic speaking customers across currencies.",
        results: [
          "Built a bilingual English/Arabic (RTL) storefront with multi-currency support for scarves, abayas, and dresses.",
          "Implemented advanced filtering by collection, color, size, and stock status with category-based search.",
          "Developed cart, checkout, discounts & offers, and a customer loyalty program to drive repeat orders.",
        ],
      },
      freshbox: {
        title: "On-Demand Laundry Service Platform",
        problem: "Customers needed a convenient way to book doorstep laundry pickup and track orders in real time.",
        results: [
          "Built Stripe subscription plans so users can order based on their selected service plan.",
          "Developed order creation and tracking plus a rider panel for pickup and drop-off between facility and customers.",
          "Implemented real-time chat between customers and riders to coordinate pickup and delivery.",
        ],
      },
      carfig: {
        title: "Nationwide Car Marketplace",
        problem: "",
        results: [
          "Built advanced vehicle search across 6M+ live listings, filterable by make, model, trim, and year.",
          "Integrated an interactive dealership locator map covering 80K+ dealerships across all 50 US states.",
        ],
      },
      uw48: {
        title: "Basketball Recruiting Showcase Platform",
        problem: "",
        results: [
          "Built a searchable player roster with position and country filters, plus full profiles featuring bio, stats, and game film.",
          "Implemented event registration and waitlist flows connecting international prospects with US college coaches.",
        ],
      },
    },
  },
  tape: [
    "AI-Powered", "RAG Pipelines", "Tool Calling", "Scalable", "Maintainable", "Accessible", "Responsive",
    "Optimized", "Secure", "Modular", "Robust", "Reliable", "SEO friendly", "Automated",
  ],
  experience: {
    eyebrow: "Career Journey",
    title: "Work Experience",
    subtitle: "2.5+ years shipping production-grade software for e-commerce, education, hospitality, healthcare, and marketing clients.",
    jobs: [
      {
        role: "Full Stack Developer",
        location: "Lahore, Pakistan",
        period: "Mar 2026 — Present",
        achievements: [
          "Build and maintain full-stack web applications end to end with React.js, Next.js, Node.js, and Python FastAPI, delivering scalable frontends and reliable backend services.",
          "Developed browser extensions integrated with backend APIs to streamline user workflows and automate repetitive tasks.",
          "Improved application performance by refactoring code and optimizing APIs, resulting in faster load times and a smoother user experience.",
        ],
        clients: [
          {
            tagline: "Shopify Order Management · US Client",
            points: [
              "Order platform syncing 500+ daily Shopify orders via webhooks, cutting manual processing by ~60%.",
              "BullMQ job queues, Casbin RBAC admin dashboard, Twilio/SendGrid notifications, and ShipStation fulfilment.",
            ],
          },
          {
            tagline: "AI Ad Campaign Platform · Alvo Marketing",
            points: [
              "Turns any business link into a full ad campaign across 100+ channels in ~3 minutes.",
              "LLM copy + Gemini creatives, Jina Reader scraping, and Trigger.dev v4 background pipelines.",
            ],
          },
        ],
      },
      {
        role: "MERN Stack Developer",
        location: "Remote",
        period: "Oct 2024 — Feb 2026",
        achievements: [
          "Developed MERN stack applications across Education, Hotel Booking, Sports, and AI-powered solutions for business and personal use cases.",
          "Built AI features with LangChain and multi-model integrations supporting context-aware conversations, tool calling, and scalable multi-model workflows.",
          "Contributed to a hotel booking platform with interactive maps, favorites, and side-by-side hotel comparison tools.",
          "Worked on a sports player ranking platform displaying player stats, ranks, and performance insights across multiple sports.",
          "Improved app performance by refactoring code and upgrading dependencies, leading to faster load times.",
        ],
        clients: [],
      },
      {
        role: "MERN Stack Developer",
        location: "Bahawalpur, Pakistan",
        period: "Dec 2023 — May 2024",
        achievements: [
          "Built full-stack MERN web applications for e-commerce and healthcare clients.",
          "Developed responsive UIs with React.js, Tailwind CSS, Redux Toolkit, and React Hook Form.",
          "Designed REST APIs with Node.js and Express.js and managed MongoDB for secure, optimized data storage.",
          "Collaborated through Git/GitHub version control workflows.",
        ],
        clients: [],
      },
    ],
  },
  skills: {
    eyebrow: "Technical Skills",
    title: "What I Work With",
    subtitle: "JavaScript, TypeScript, and Python across the full stack — with AI at the core.",
    tabs: { ai: "AI & LLMs", frontend: "Frontend", backend: "Backend", cloud: "Cloud & Data" },
    years: "yrs",
    education: {
      title: "Education",
      degree: "Bachelor of Information Technology (BS IT)",
      school: "Islamia University of Bahawalpur, Punjab, Pakistan",
      period: "Nov 2020 — Jun 2024",
    },
    languages: {
      title: "Languages",
      items: [
        { name: "Urdu", level: "Native" },
        { name: "English", level: "Professional" },
      ],
    },
  },
  about: {
    eyebrow: "About Me",
    title: "A Glimpse Into My World",
    subtitle: "Learn more about who I am, what I do, and what inspires me.",
    watches: "My Watches",
    toolbox: "My Toolbox",
    toolboxText: "Explore the technologies and tools I use to craft digital experiences.",
    beyond: "Beyond the Code",
    beyondText: "Explore my interests and hobbies beyond the digital realm. Drag them around!",
    hobbies: ["Music", "Photography", "Reading", "Movies", "Running", "Gaming", "Cricket", "Volleyball"],
    maps: "Open in Google Maps",
    music: "Music Lover",
    musicText: "Code tastes better with a soundtrack. Here's what's spinning while I ship.",
    nowPlaying: "Now vibing",
  },
  contact: {
    title: "Let's create something amazing together",
    subtitle: "Ready to bring your next project to life? Drop a message — my little buddy is listening.",
    send: "Send message",
    emailMe: "Send me an email",
    name: "Your name",
    email: "Your email",
    message: "Tell me about your project…",
    copied: "Copied to clipboard 🚀",
    copyFailed: "Failed to copy",
    bubbles: {
      idle: "Psst… say hi! 👋",
      name: "Nice to meet you, {name}!",
      email: "I'll write that down ✍️",
      message: "Ooh, tell me more…",
      long: "This sounds exciting!! 🤩",
      copied: "Copied! Go paste it ✨",
      sent: "Opening your mail app 🚀",
      missing: "Fill in your email & message first 🙏",
    },
  },
  footer: {
    rights: "Designed & built with ❤️ by Arslan",
  },
};

export type Dictionary = typeof en;

const ur: Dictionary = {
  nav: {
    home: "ہوم",
    projects: "پروجیکٹس",
    experience: "تجربہ",
    skills: "مہارتیں",
    about: "میرے بارے میں",
    contact: "رابطہ",
  },
  ui: {
    light: "لائٹ موڈ پر جائیں",
    dark: "ڈارک موڈ پر جائیں",
    language: "زبان",
  },
  hero: {
    status: "دنیا بھر میں ریموٹ کام کے لیے دستیاب",
    title: ["AI", "سے چلنے والی", "فل اسٹیک", "پروڈکٹس بنانا"],
    highlight: 0,
    subtitle:
      "فل اسٹیک ڈیولپر جو AI پروڈکٹس شروع سے آخر تک تیار کرتا ہے — LLM انٹیگریشنز، RAG پائپ لائنز اور ٹول کالنگ ایجنٹس سے لے کر Next.js، NestJS اور FastAPI کے ساتھ قابلِ توسیع APIs اور خوبصورت فرنٹ اینڈز تک۔",
    explore: "میرا کام دیکھیں",
    resume: "ریزیومے دیکھیں",
    connect: "رابطہ کریں",
    stats: ["سال کا تجربہ", "AI ماڈلز شامل کیے", "روزانہ آرڈرز سنک", "اشتہاری چینلز خودکار"],
  },
  projects: {
    eyebrow: "حقیقی نتائج",
    title: "نمایاں پروجیکٹس",
    subtitle: "AI کوپائلٹس، مارکیٹنگ آٹومیشن اور ای کامرس پلیٹ فارمز جو حقیقی صارفین استعمال کر رہے ہیں۔",
    tabs: { all: "تمام", ai: "AI", commerce: "کامرس", platforms: "پلیٹ فارمز" },
    jump: "کیس اسٹڈی دیکھیں",
    visit: "لائیو سائٹ دیکھیں",
    items: {
      clasy: {
        title: "اساتذہ کے لیے AI کوپائلٹ",
        problem: "اساتذہ طلبہ کے ساتھ وقت گزارنے کے بجائے تحقیق، مواد کی تیاری اور غیر تدریسی کاموں میں گھنٹوں صرف کرتے ہیں۔",
        results: [
          "10 سے زائد AI ماڈلز (OpenAI، Gemini، Perplexity، Flux وغیرہ) کو ایک ہی انٹرفیس میں یکجا کیا۔",
          "تصویر سازی، Tavily ویب سرچ، Wolfram Alpha، ویکٹر سرچ اور کوڈ انٹرپریٹر کے لیے ٹول کالنگ شامل کی۔",
          "فائلز، ٹیکسٹ اور لنکس سے کسٹم AI پرسونا بنائے تاکہ ہر ماڈل کے ساتھ ذاتی نوعیت کی گفتگو ہو سکے۔",
        ],
      },
      alvo: {
        title: "AI مارکیٹنگ کیمپین پلیٹ فارم",
        problem: "چھوٹے کاروباروں کے پاس مؤثر اشتہاری مہمات بنانے اور چلانے کا وقت اور مہارت نہیں ہوتی۔",
        results: [
          "کسی بھی کاروباری لنک کو تقریباً 3 منٹ میں 100+ چینلز پر مکمل اشتہاری مہم میں بدل دیتا ہے۔",
          "Gemini تصاویر کے ساتھ LLM مواد، Jina Reader اسکریپنگ اور Trigger.dev v4 پائپ لائنز۔",
          "کثیر لسانی (i18n) سائٹ، YapIt Ads API کے ذریعے اشتہارات اور DigitalOcean Spaces CDN پر میڈیا۔",
        ],
      },
      noor: {
        title: "دو لسانی ملبوسات ای کامرس اسٹور",
        problem: "ایک فیشن برانڈ کو انگریزی اور عربی بولنے والے صارفین کے لیے کثیر کرنسی آن لائن اسٹور درکار تھا۔",
        results: [
          "اسکارف، عبایا اور ملبوسات کے لیے انگریزی/عربی (RTL) دو لسانی اسٹور کثیر کرنسی کے ساتھ بنایا۔",
          "کلیکشن، رنگ، سائز اور اسٹاک کے لحاظ سے جدید فلٹرز اور زمرہ وار سرچ۔",
          "کارٹ، چیک آؤٹ، ڈسکاؤنٹس اور لائلٹی پروگرام تاکہ صارفین بار بار خریداری کریں۔",
        ],
      },
      freshbox: {
        title: "آن ڈیمانڈ لانڈری سروس پلیٹ فارم",
        problem: "صارفین کو گھر سے لانڈری اٹھوانے اور آرڈر کو لائیو ٹریک کرنے کا آسان طریقہ درکار تھا۔",
        results: [
          "Stripe سبسکرپشن پلانز تاکہ صارفین اپنے منتخب پلان کے مطابق آرڈر کریں۔",
          "آرڈر بنانے اور ٹریک کرنے کا نظام اور رائیڈرز کے لیے پک اپ/ڈراپ پینل۔",
          "صارفین اور رائیڈرز کے درمیان ریئل ٹائم چیٹ۔",
        ],
      },
      carfig: {
        title: "ملک گیر کار مارکیٹ پلیس",
        problem: "",
        results: [
          "60 لاکھ+ لائیو لسٹنگز میں میک، ماڈل، ٹرم اور سال کے لحاظ سے جدید سرچ۔",
          "امریکہ کی تمام 50 ریاستوں کے 80 ہزار+ ڈیلرز کا انٹرایکٹو نقشہ۔",
        ],
      },
      uw48: {
        title: "باسکٹ بال ریکروٹنگ شوکیس پلیٹ فارم",
        problem: "",
        results: [
          "پوزیشن اور ملک کے فلٹرز کے ساتھ کھلاڑیوں کی فہرست اور بائیو، اعداد و شمار اور گیم ویڈیوز پر مشتمل پروفائلز۔",
          "ایونٹ رجسٹریشن اور ویٹ لسٹ جو بین الاقوامی کھلاڑیوں کو امریکی کالج کوچز سے جوڑتی ہے۔",
        ],
      },
    },
  },
  tape: [
    "AI سے چلنے والا", "RAG پائپ لائنز", "ٹول کالنگ", "قابلِ توسیع", "قابلِ دیکھ بھال", "قابلِ رسائی", "ریسپانسیو",
    "تیز رفتار", "محفوظ", "ماڈیولر", "مضبوط", "قابلِ اعتماد", "SEO دوست", "خودکار",
  ],
  experience: {
    eyebrow: "کیریئر کا سفر",
    title: "کام کا تجربہ",
    subtitle: "ای کامرس، تعلیم، ہاسپیٹیلٹی، صحت اور مارکیٹنگ کلائنٹس کے لیے 2.5+ سال کا پروڈکشن سافٹ ویئر۔",
    jobs: [
      {
        role: "فل اسٹیک ڈیولپر",
        location: "لاہور، پاکستان",
        period: "مارچ 2026 — تاحال",
        achievements: [
          "React.js، Next.js، Node.js اور Python FastAPI کے ساتھ مکمل ویب ایپلیکیشنز بنانا اور برقرار رکھنا۔",
          "بیک اینڈ APIs سے منسلک براؤزر ایکسٹینشنز بنائیں تاکہ بار بار کے کام خودکار ہوں۔",
          "کوڈ ری فیکٹرنگ اور API بہتری سے ایپ کی رفتار بڑھائی اور صارف کا تجربہ بہتر بنایا۔",
        ],
        clients: [
          {
            tagline: "Shopify آرڈر مینجمنٹ · امریکی کلائنٹ",
            points: [
              "روزانہ 500+ Shopify آرڈرز ویب ہکس سے سنک، دستی کام میں ~60% کمی۔",
              "BullMQ قطاریں، Casbin RBAC ڈیش بورڈ، Twilio/SendGrid نوٹیفیکیشنز اور ShipStation۔",
            ],
          },
          {
            tagline: "AI اشتہاری پلیٹ فارم · Alvo Marketing",
            points: [
              "کسی بھی لنک کو ~3 منٹ میں 100+ چینلز پر مکمل مہم میں بدل دیتا ہے۔",
              "LLM مواد + Gemini تصاویر، Jina Reader اور Trigger.dev v4 پائپ لائنز۔",
            ],
          },
        ],
      },
      {
        role: "MERN اسٹیک ڈیولپر",
        location: "ریموٹ",
        period: "اکتوبر 2024 — فروری 2026",
        achievements: [
          "تعلیم، ہوٹل بکنگ، کھیل اور AI حل کے لیے MERN ایپلیکیشنز تیار کیں۔",
          "LangChain اور ملٹی ماڈل انٹیگریشنز کے ساتھ AI فیچرز: سیاق و سباق والی گفتگو اور ٹول کالنگ۔",
          "انٹرایکٹو نقشوں، پسندیدہ اور موازنہ ٹولز والے ہوٹل بکنگ پلیٹ فارم پر کام کیا۔",
          "کھلاڑیوں کی رینکنگ اور کارکردگی دکھانے والے اسپورٹس پلیٹ فارم پر کام کیا۔",
          "ری فیکٹرنگ اور اپ گریڈز سے ایپ تیز کی۔",
        ],
        clients: [],
      },
      {
        role: "MERN اسٹیک ڈیولپر",
        location: "بہاولپور، پاکستان",
        period: "دسمبر 2023 — مئی 2024",
        achievements: [
          "ای کامرس اور صحت کے کلائنٹس کے لیے MERN ویب ایپلیکیشنز بنائیں۔",
          "React.js، Tailwind CSS، Redux Toolkit اور React Hook Form کے ساتھ ریسپانسیو UI۔",
          "Node.js اور Express.js سے REST APIs اور MongoDB میں محفوظ ڈیٹا اسٹوریج۔",
          "Git/GitHub کے ذریعے ٹیم کے ساتھ کام کیا۔",
        ],
        clients: [],
      },
    ],
  },
  skills: {
    eyebrow: "تکنیکی مہارتیں",
    title: "میں کن چیزوں سے کام کرتا ہوں",
    subtitle: "پوری اسٹیک میں JavaScript، TypeScript اور Python — اور مرکز میں AI۔",
    tabs: { ai: "AI اور LLMs", frontend: "فرنٹ اینڈ", backend: "بیک اینڈ", cloud: "کلاؤڈ اور ڈیٹا" },
    years: "سال",
    education: {
      title: "تعلیم",
      degree: "بیچلر آف انفارمیشن ٹیکنالوجی (BS IT)",
      school: "اسلامیہ یونیورسٹی بہاولپور، پنجاب، پاکستان",
      period: "نومبر 2020 — جون 2024",
    },
    languages: {
      title: "زبانیں",
      items: [
        { name: "اردو", level: "مادری زبان" },
        { name: "انگریزی", level: "پیشہ ورانہ" },
      ],
    },
  },
  about: {
    eyebrow: "میرے بارے میں",
    title: "میری دنیا کی ایک جھلک",
    subtitle: "جانیں میں کون ہوں، کیا کرتا ہوں اور مجھے کیا متاثر کرتا ہے۔",
    watches: "میری پسندیدہ",
    toolbox: "میرا ٹول باکس",
    toolboxText: "وہ ٹیکنالوجیز اور ٹولز جن سے میں ڈیجیٹل تجربات بناتا ہوں۔",
    beyond: "کوڈ سے آگے",
    beyondText: "ڈیجیٹل دنیا سے باہر میرے مشاغل۔ انہیں گھسیٹ کر دیکھیں!",
    hobbies: ["موسیقی", "فوٹوگرافی", "مطالعہ", "فلمیں", "دوڑ", "گیمنگ", "کرکٹ", "والی بال"],
    maps: "گوگل میپس میں کھولیں",
    music: "موسیقی کا شوقین",
    musicText: "کوڈ ساؤنڈ ٹریک کے ساتھ زیادہ مزہ دیتا ہے۔ کام کے دوران یہ چل رہا ہوتا ہے۔",
    nowPlaying: "ابھی سن رہا ہوں",
  },
  contact: {
    title: "آئیں مل کر کچھ شاندار بنائیں",
    subtitle: "اپنا اگلا پروجیکٹ شروع کرنے کے لیے تیار ہیں؟ پیغام بھیجیں — میرا چھوٹا دوست سن رہا ہے۔",
    send: "پیغام بھیجیں",
    emailMe: "مجھے ای میل کریں",
    name: "آپ کا نام",
    email: "آپ کی ای میل",
    message: "اپنے پروجیکٹ کے بارے میں بتائیں…",
    copied: "کلپ بورڈ پر کاپی ہو گیا 🚀",
    copyFailed: "کاپی نہیں ہو سکا",
    bubbles: {
      idle: "سنیں… ہیلو کہیں! 👋",
      name: "آپ سے مل کر خوشی ہوئی، {name}!",
      email: "میں لکھ لیتا ہوں ✍️",
      message: "واہ، مزید بتائیں…",
      long: "یہ تو زبردست لگ رہا ہے!! 🤩",
      copied: "کاپی ہو گیا! اب پیسٹ کریں ✨",
      sent: "آپ کی میل ایپ کھل رہی ہے 🚀",
      missing: "پہلے ای میل اور پیغام لکھیں 🙏",
    },
  },
  footer: {
    rights: "❤️ کے ساتھ ارسلان نے ڈیزائن کیا",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, ur };

export const site = {
  name: "Muhammad Bilal",
  title: "Mid-Level Full Stack Developer | Frontend Specialist",
  location: "Karachi, Pakistan",
  availability: "Open to work",
  focus: "Full stack",
  // Rotating pairs for the hero: "I ship {from} into {to}."
  tagline: [
    ["ideas", "apps"],
    ["designs", "products"],
    ["briefs", "screens"],
  ],
  about: [
    "I'm M. Bilal, a Full Stack Developer with 3 years building web and mobile apps. I focus on frontend — clean, responsive interfaces and smooth flows — and I also work across APIs, backend, and databases.",
    "Stack: JavaScript, TypeScript, React, Next.js, React Native, Flutter, Node.js, and Firebase. I like shipping with teams, tightening performance, and writing code that stays easy to change. Alongside work, I'm pursuing a Bachelor's in Computer Science.",
  ],
  email: "bilalkhanshakir@gmail.com",
  resume: "/resume.pdf",
  links: [
    { label: "Gmail", href: "mailto:bilalkhanshakir@gmail.com" },
    { label: "GitHub", href: "https://github.com/mbilal-09" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/m-bilaal/" },
    { label: "WhatsApp", href: "https://wa.me/923100057569" },
  ],
  work: [
    {
      index: "01",
      title: "Jadwa Investment",
      meta: "Saudi fintech · DigiTrends",
      summary:
        "Saudi app for Shariah-compliant investing — portfolio, fund subscribe and redeem, Saudi Exchange trading, riyal and dollar transfers, and statements. Web, iPhone, and Android.",
      did: "Built the web portal and React Native frontend: live prices and trading over SignalR, fund flows, portfolio and statements, and multi-currency transfers.",
      role: "React.js, React Native, SignalR",
      links: [
        { label: "Web", href: "https://portal.jadwa.com/" },
        {
          label: "Android",
          href: "https://play.google.com/store/apps/details?id=jadwa.invest.app&pcampaignid=web_share",
        },
        { label: "iOS", href: "https://apps.apple.com/sa/app/jadwa-investment/id6474286972" },
      ],
    },
    {
      index: "02",
      title: "EctoTrack",
      meta: "Construction · Freelance",
      summary:
        "Keeps inventory, vehicles, and purchasing in one place for construction teams across multiple sites — so the site and the office share the same records.",
      did: "Built the frontend from scratch: inventory, vehicles, purchasing, and the dashboard.",
      role: "React, Vite, Firebase",
      links: [{ label: "Web", href: "https://ectotrack.com/" }],
    },
    {
      index: "03",
      title: "Ask Me Anything",
      meta: "AI assistant · Freelance",
      summary:
        "OpenAI chat app for answers, essays, emails, and short copy, with weekly, monthly, and yearly plans in-app.",
      did: "Built the chat UI and OpenAI integration, wired RevenueCat subscriptions, and shipped to the App Store.",
      role: "Flutter, Firebase, OpenAI, RevenueCat",
      links: [
        {
          label: "iOS",
          href: "https://apps.apple.com/us/app/ask-me-anything-ai-assistant/id1667766826",
        },
      ],
    },
  ],
  more: [
    {
      title: "Dream Meaning PRO",
      meta: "AI · Freelance",
      summary:
        "Log a dream and get symbol explanations via OpenAI, plus a dream dictionary and paid plans.",
      links: [
        { label: "iOS", href: "https://apps.apple.com/us/app/dream-meaning-pro/id6447387536" },
      ],
    },
    {
      title: "Dono Volunteering",
      meta: "Volunteering · DigiTrends",
      summary:
        "Connects students, nonprofits, and local businesses. Students pick up donated food, follow a route, and log hours — with live location during delivery.",
      links: [
        {
          label: "Android",
          href: "https://play.google.com/store/apps/details?id=com.dono&hl=en",
        },
        { label: "iOS", href: "https://apps.apple.com/us/app/dono-volunteering/id6478546455" },
      ],
    },
    {
      title: "GI Connect",
      meta: "Medical · DigiTrends",
      summary:
        "Site for gastroenterology professionals in Pakistan — guidelines, lectures, research, and a community for events and peers.",
      links: [{ label: "Web", href: "https://gi-connects.com/" }],
    },
    {
      title: "Pharma Asia",
      meta: "Conference · DigiTrends",
      summary:
        "Companion app for Pharma Asia — exhibitors, speakers, and sessions so visitors can plan the day.",
      links: [
        {
          label: "Android",
          href: "https://play.google.com/store/apps/details?id=com.pharmaasia&pcampaignid=web_share",
        },
        { label: "iOS", href: "https://apps.apple.com/us/app/pharma-asia/id6755405385" },
      ],
    },
    {
      title: "Build Asia",
      meta: "Conference · DigiTrends",
      summary:
        "Companion app for Pakistan’s construction and real estate exhibition — schedule, floor plan, exhibitors, and chat.",
      links: [
        {
          label: "Android",
          href: "https://play.google.com/store/apps/details?id=com.buildasia&pcampaignid=web_share",
        },
        { label: "iOS", href: "https://apps.apple.com/in/app/build-asia/id6757343371?l=ur" },
      ],
    },
    {
      title: "Health Asia",
      meta: "Conference · DigiTrends",
      summary:
        "Companion app for Health Asia in Karachi — schedule, speakers, exhibitors, map, and chat.",
      links: [
        {
          label: "Android",
          href: "https://play.google.com/store/apps/details?id=com.conference.dt&pcampaignid=web_share",
        },
        { label: "iOS", href: "https://apps.apple.com/us/app/health-asia/id6753916797" },
      ],
    },
  ],
  industries: [
    { name: "Fintech", count: 4 },
    { name: "IT Services", count: 4 },
    { name: "Healthcare", count: 3 },
    { name: "AI", count: 3 },
    { name: "Construction", count: 2 },
    { name: "E-commerce", count: 2 },
    { name: "Logistics", count: 2 },
    { name: "Retail", count: 2 },
    { name: "Technology", count: 3 },
  ],
  // Grouped for the Stack section; each note is the one-line caption on its card.
  skills: [
    {
      group: "Frontend",
      note: "Responsive web apps, portals, and dashboards.",
      items: ["React", "Next.js", "Vite", "JavaScript", "TypeScript", "Tailwind", "Redux Toolkit"],
    },
    {
      group: "Backend & data",
      note: "APIs, databases, auth, and realtime updates.",
      items: ["Node.js", "Express", "MongoDB", "Firebase", "Supabase", "SignalR"],
    },
    {
      group: "Mobile",
      note: "iOS and Android apps, shipped to both stores.",
      items: ["React Native", "Flutter", "Dart"],
    },
    {
      group: "AI & payments",
      note: "LLM features and in-app subscriptions.",
      items: ["OpenAI", "Gemini", "RevenueCat"],
    },
    {
      group: "Delivery",
      note: "From first commit to release and beyond.",
      items: ["CI/CD", "Product delivery"],
    },
  ],
  experience: [
    {
      period: "May 2024 — Present",
      role: "Mid-Level Full Stack Developer",
      place: "DigiTrends · Full-time · On-site",
      stack: [
        "React.js",
        "Next.js",
        "Vite",
        "React Native",
        "SignalR",
        "Firebase",
        "Flutter",
        "TypeScript",
        "Tailwind",
        "Node.js",
        "MongoDB",
      ],
      detail: [
        "Built Jadwa Investment’s frontend on web and React Native: live prices and trading over SignalR, fund subscribe and redeem, portfolio and statements, and riyal and dollar transfers.",
        "Shipped Dono Volunteering, GI Connect, and the Pharma Asia, Build Asia, and Health Asia conference apps.",
      ],
    },
    {
      period: "June 2024 — Present",
      role: "Freelance Full Stack Developer",
      place: "Self-employed · Freelance",
      stack: [
        "Next.js",
        "Vite",
        "React Native",
        "Firebase",
        "Flutter",
        "TypeScript",
        "Tailwind",
        "Node.js",
        "MongoDB",
        "OpenAI",
        "Supabase",
      ],
      detail: [
        "Built EctoTrack’s frontend from scratch in React, Vite, and Firebase: inventory, vehicles, purchasing, and the dashboard.",
        "Shipped Ask Me Anything to the App Store (chat UI, OpenAI, RevenueCat). Also worked on Dream Meaning PRO.",
      ],
    },
    {
      period: "Jan 2024 — May 2024",
      role: "Junior Full Stack Developer",
      place: "DigiApps Solutions · Full-time · On-site",
      stack: [
        "React.js",
        "Next.js",
        "React Native",
        "Firebase",
        "TypeScript",
        "Tailwind",
        "Node.js",
        "MongoDB",
      ],
      detail: [
        "Built and shipped web and mobile features with React, Node.js, and MongoDB.",
        "Owned responsive UI work and REST APIs that powered those features end to end.",
      ],
    },
    {
      period: "Oct 2023 — Dec 2023",
      role: "MERN Stack Intern",
      place: "BNG Labs · Internship · Remote",
      stack: [
        "React.js",
        "Next.js",
        "JavaScript",
        "TypeScript",
        "Tailwind",
        "Node.js",
        "MongoDB",
      ],
      detail: [
        "Implemented product features on a live MERN stack with React, Node.js, and MongoDB.",
        "Paired with the team on reviews, bug fixes, and day-to-day delivery.",
      ],
    },
  ],
}

// ─── Portfolio Content ────────────────────────────────────────────────────────
// Structured from CV and LinkedIn profile of Eshetu Lukas

export const personalInfo = {
  name: "Eshetu Lukas",
  initials: "EL",
  title: "Senior Mobile Engineer",
  subtitle: "iOS · Android · Flutter",
  tagline: "I build mobile experiences that feel like magic.",
  description:
    "Senior Mobile Engineer with 7+ years of experience designing, building, and shipping high-quality iOS and Android applications with Flutter. Proven track record leading remote teams and delivering complex products — live streaming, fintech, real estate, and social platforms — on time and within budget. Trained by Google-recognized Flutter & Dart experts, contributor to the widely used Stacked framework.",
  email: "tekalukas@gmail.com",
  phone: "+971523446883",
  linkedin: "https://linkedin.com/in/eshetu-lukas-83a677192",
  github: "https://github.com/eshetulukas",
  location: "Dubai, UAE · Remote Worldwide",
  availability: "Open to opportunities",
  yearsOfExperience: 7,
  appsBuilt: "15+",
  satisfactionRate: "80%",
  efficiencyGain: "40%",
};

// ─── Experience ───────────────────────────────────────────────────────────────

export type Experience = {
  id: number;
  company: string;
  role: string;
  period: string;
  periodShort: string;
  location: string;
  type?: string;
  description: string;
  highlights: string[];
  tags: string[];
  current: boolean;
};

export const experiences: Experience[] = [
  {
    id: 1,
    company: "Weloop",
    role: "Lead Flutter Engineer",
    period: "January 2024 – Present",
    periodShort: "2024 – Now",
    location: "USA (Remote)",
    type: "Full-time",
    description:
      "Leading mobile engineering for a real-time social platform with live streaming, AI-powered content, and a full creator monetization ecosystem.",
    highlights: [
      "Built real-time Live Streaming & Broadcasting with chat, reactions, and virtual gifts",
      "Developed Multi-Media Content Creation tools for photos, videos, and stories",
      "Engineered Virtual Gift & Monetization system with coin economy and Stripe payouts",
      "Implemented GPS-based Advanced Search & Discovery for localized content",
      "Designed Social Networking layer with followers, groups, and friend management",
      "Built Smart Content Recommendations powered by AI personalization",
      "Deployed Notification System for comments, likes, follows, streams, and chats",
      "Integrated Privacy & Security features including blocking, reporting, and moderation",
      "Shipped customizable chat themes and group chats with topic rooms",
    ],
    tags: ["Flutter", "Dart", "Firebase", "WebRTC", "Stripe", "AI", "GCP"],
    current: true,
  },
  {
    id: 6,
    company: "DirUp",
    role: "Lead Mobile Engineer",
    period: "August 2026 – Present",
    periodShort: "2026 – Now",
    location: "Remote",
    description:
      "Leading mobile development of DirUp, a social app for sharing photos, short videos, and stories, with communities, chat, and one-on-one calls — live on Google Play.",
    highlights: [
      "Built the full-screen short-video feed, the following feed, and stories",
      "Developed in-app creation tools: camera capture, photo editing, and video trimming",
      "Delivered private and group chats with media sharing and one-on-one calls",
      "Designed and built the DirUp landing page with Next.js and TypeScript",
    ],
    tags: ["Flutter", "Dart", "Video", "Real-time", "Next.js"],
    current: true,
  },
  {
    id: 2,
    company: "Bnbit",
    role: "Lead Flutter Engineer",
    period: "2023 – 2026",
    periodShort: "2023 – 2026",
    location: "USA (Remote)",
    type: "Part-time",
    description:
      "Built Bnbit, which began as a location-first marketplace for local businesses and has grown into a creator-earnings platform with 200K+ downloads, live on the App Store and Google Play.",
    highlights: [
      "Implemented location-aware discovery with category browsing, business profiles, branches, menus, and product search",
      "Engineered the full marketplace flow: cart, checkout, order tracking, and order history",
      "Developed in-app chat between customers and businesses with unread badges and transaction-linked conversations",
      "Built a rewards and monetization system with star recharges, gifting, and supporter-locked creator content",
      "Delivered merchant-side tooling for profiles, branch and product management, and order handling",
    ],
    tags: ["Flutter", "Dart", "Firebase", "Google Maps", "Payments"],
    current: false,
  },
  {
    id: 5,
    company: "RenoAssist",
    role: "Lead Flutter Engineer",
    period: "December 2022 – February 2024",
    periodShort: "2022 – 2024",
    location: "Canada, Toronto (Remote)",
    type: "Full-time",
    description:
      "Led mobile development for a real-estate platform connecting property buyers and sellers with intelligent search, chat, and scheduling.",
    highlights: [
      "Built Property Listing System with detailed profiles, images, and descriptions",
      "Implemented GPS-based Advanced Search & Discovery with categories and filters",
      "Developed Real-Time Chat & Messaging between buyers and sellers with media sharing",
      "Engineered Booking & Scheduling for property visits and seller appointments",
      "Designed User Dashboard for listings, favorites, inquiries, and bookings",
      "Integrated Secure Authentication & Role-based access for buyers, sellers, and admins",
      "Map-Based Browsing for nearby properties and neighborhood exploration",
    ],
    tags: [
      "Flutter",
      "Dart",
      "Google Maps",
      "Firebase",
      "REST API",
      "PostgreSQL",
    ],
    current: false,
  },
  {
    id: 3,
    company: "Mekfeya Financial Technologies",
    role: "Lead Mobile Engineer",
    period: "May 2023 – February 2024",
    periodShort: "2023 – 2024",
    location: "USA & Ethiopia (Remote)",
    type: "Part-time",
    description:
      "Led end-to-end development of the Mekfeya CashBook fintech app and created internal Flutter packages for team-wide code reuse.",
    highlights: [
      "Led development of the Mekfeya CashBook app, delivering the full product on schedule",
      "Engineered a reusable Flutter package library enforcing best practices across the team",
      "Executed end-to-end planning, design, and deployment of backend and frontend",
      "Collaborated with UI/UX team on modern Material Design implementation",
      "Advised team members on architecture patterns — boosting customer satisfaction by 80%",
    ],
    tags: ["Flutter", "Dart", "FinTech", "Architecture", "CI/CD"],
    current: false,
  },
  {
    id: 4,
    company: "FilledStacks",
    role: "Flutter Engineer",
    period: "September 2019 – November 2022",
    periodShort: "2019 – 2022",
    location: "USA & South Africa (Remote)",
    type: "Full-time",
    description:
      "Core contributor to the Stacked Flutter architecture framework and built multiple production apps from scratch for diverse industries.",
    highlights: [
      "Maintained and extended 'Stacked' — a widely-used Flutter state management framework",
      "Built 3 production apps: Live Entertainment booking, Five-a-side football, Artist booking",
      "Achieved 40% increase in development efficiency through seamless UX implementation",
      "Introduced payment workflows that reduced payment-related issues by 30%",
      "Elevated QA team satisfaction by 40% through structured bi-weekly testing releases",
      "Mentored junior developers and conducted thorough code reviews",
    ],
    tags: [
      "Flutter",
      "Dart",
      "Stacked",
      "iOS",
      "Android",
      "Payments",
      "Open Source",
    ],
    current: false,
  },
];

// ─── Projects ─────────────────────────────────────────────────────────────────

export type Project = {
  id: number;
  name: string;
  description: string;
  longDescription: string;
  tags: string[];
  featured: boolean;
  category: string;
  image?: string;
  url?: string;
  metrics?: string;
  /** Standout result, shown as a badge on the card in place of "Featured". */
  highlight?: string;
};

export const projects: Project[] = [
  {
    id: 1,
    name: "Weloop",
    description:
      "Real-time social platform with live streaming, AI content recommendations, and creator monetization.",
    longDescription:
      "A feature-rich social app with live streaming, virtual gift economy, multi-media creation, and AI-powered personalization — built with Flutter and Firebase.",
    image: "/projects/weloop.png",
    url: "https://weloop.app/",
    tags: ["Flutter", "WebRTC", "Firebase", "AI", "Stripe"],
    featured: true,
    category: "Social",
    metrics: "Live Streaming · AI Personalization · Virtual Economy",
  },
  {
    id: 7,
    name: "Bnbit",
    description:
      "Creator platform where fans support creators with stars, unlock exclusive posts, and brands hire them for paid campaigns.",
    longDescription:
      "A creator-earnings app with star gifts, locked posts, episodic series, and paid brand campaigns, with earnings paid out from a single wallet.",
    image: "/projects/bnbit.png",
    url: "https://play.google.com/store/apps/details?id=com.bnbit.app",
    tags: ["Flutter", "Firebase", "Payments", "Real-time"],
    featured: true,
    highlight: "200K+ downloads",
    category: "Creator Economy",
    metrics: "Star Gifts · Locked Content · Brand Campaigns",
  },
  {
    id: 9,
    name: "DirUp",
    description:
      "Social app for sharing photos, short videos, and stories, with communities, group chats, and one-on-one calls.",
    longDescription:
      "A social app that brings a short-video feed, stories, an in-app photo and video editor, group chats, and one-on-one calling together in one place.",
    image: "/projects/dirup.png",
    url: "https://play.google.com/store/apps/details?id=com.dirup.app",
    tags: ["Flutter", "Video", "Chat", "Calls"],
    featured: true,
    category: "Social",
    metrics: "Short Video · Stories · Chat & Calls",
  },
  {
    id: 2,
    name: "Stacked Framework",
    description:
      "Popular open-source Flutter state management architecture used by thousands of developers worldwide.",
    longDescription:
      "Core contributor to the Stacked package — a Flutter architecture framework emphasizing scalability, testability, and clean separation of concerns.",
    image: "/projects/stacked.png",
    url: "https://pub.dev/packages/stacked",
    tags: ["Flutter", "Dart", "Open Source", "Architecture"],
    featured: true,
    category: "Open Source",
    metrics: "Open Source · Community-driven · Production-grade",
  },
  {
    id: 3,
    name: "Mekfeya CashBook",
    description:
      "End-to-end fintech mobile app for cash flow tracking with 80% improvement in customer satisfaction.",
    longDescription:
      "A complete financial management mobile application with transaction tracking, reporting, and team collaboration features — built solo from planning to deployment.",
    image: "/projects/mekfeya-cashbook.png",
    url: "https://play.google.com/store/apps/details?id=com.mekfeya.fintracker",
    tags: ["Flutter", "FinTech", "Firebase", "Material Design"],
    featured: true,
    category: "FinTech",
    metrics: "80% Customer Satisfaction Boost · Solo Built · Full-Stack",
  },
  {
    id: 8,
    name: "Amakari",
    description:
      "Telemedicine platform connecting patients with healthcare professionals for accessible virtual consultations.",
    longDescription:
      "A healthcare app built to deliver remote medical access through live video consultations, appointment booking, and seamless patient-provider communication.",
    image: "/projects/amakari.png",
    url: "https://play.google.com/store/apps/details?id=com.amakaridoctors.app&hl=en",
    tags: ["Flutter", "Video Call", "Live", "Booking"],
    featured: true,
    category: "Healthcare",
    metrics: "Telemedicine · Live Consultations · Booking",
  },
  {
    id: 4,
    name: "RealAssist",
    description:
      "Property marketplace with GPS search, real-time buyer-seller chat, and booking management.",
    longDescription:
      "A real-estate mobile platform featuring GPS-powered property discovery, live chat, scheduling, and a full role-based user system.",
    tags: ["Flutter", "Google Maps", "Real Estate", "Chat"],
    featured: true,
    category: "Real Estate",
    metrics: "GPS Discovery · Real-time Chat · Booking System",
  },
  {
    id: 5,
    name: "Jamm",
    description:
      "Live entertainment and artist booking platform connecting artists with event organizers.",
    longDescription:
      "A platform for discovering and booking live entertainment — built with streamlined booking flows and integrated payment processing.",
    image: "/projects/jamm.png",
    tags: ["Flutter", "Payments", "Booking", "Events"],
    featured: false,
    category: "Entertainment",
    metrics: "Seamless Booking · Payment Integration",
  },
  {
    id: 6,
    name: "Delivery Dudes",
    description:
      "Real-time last-mile delivery tracking and management for drivers and customers.",
    longDescription:
      "A delivery management application with real-time GPS tracking, driver dispatch, and live order status updates.",
    url: "https://apps.apple.com/us/app/delivery-dude/id1617994699",
    tags: ["Flutter", "Maps", "Real-time", "Logistics"],
    featured: false,
    category: "Logistics",
    metrics: "Real-time Tracking · Driver Dispatch",
  },
];

// ─── App showcase ─────────────────────────────────────────────────────────────
// The phones in the hero. Names match `projects`, which supplies the links.
// Screens are 600 x 1316 pictures in public/showcase, from each app's own artwork.
// A `video` (same size, silent) plays on the front phone in their place.

export const showcase: { name: string; line: string; color: string; screens: string[]; video?: string }[] = [
  {
    name: "Weloop",
    line: "Live streams, video loops and chat",
    color: "#22c55e",
    screens: ["/showcase/weloop-1.webp", "/showcase/weloop-2.webp", "/showcase/weloop-3.webp"],
    video: "/showcase/weloop.mp4",
  },
  {
    name: "Bnbit",
    line: "Creators get paid · 200K+ downloads",
    color: "#6d28ff",
    screens: ["/showcase/bnbit-1.webp", "/showcase/bnbit-2.webp", "/showcase/bnbit-3.webp"],
  },
  {
    name: "DirUp",
    line: "Short videos, stories and calls",
    color: "#2196f3",
    screens: ["/showcase/dirup-1.webp", "/showcase/dirup-2.webp"],
  },
  {
    name: "Mekfeya CashBook",
    line: "Sales, cash flow and reports",
    color: "#3bd600",
    screens: ["/showcase/mekfeya-1.webp", "/showcase/mekfeya-2.webp"],
  },
  {
    name: "Amakari",
    line: "See a doctor from your phone",
    color: "#1673c8",
    screens: ["/showcase/amakari-1.webp", "/showcase/amakari-2.webp"],
  },
  {
    name: "Delivery Dudes",
    line: "Dispatch and tracking for drivers",
    color: "#f5a524",
    screens: ["/showcase/delivery-1.webp", "/showcase/delivery-2.webp"],
  },
  {
    name: "Jamm",
    line: "Live entertainment and artist booking",
    color: "#7c3aed",
    screens: ["/showcase/jamm-1.webp"],
  },
];

// ─── Skills ───────────────────────────────────────────────────────────────────

export type SkillCategory = {
  label: string;
  icon: string;
  color: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    label: "Mobile",
    icon: "📱",
    color: "from-blue-500 to-cyan-400",
    skills: ["Flutter", "Dart", "iOS", "Android", "Kotlin", "Swift"],
  },
  {
    label: "Frontend",
    icon: "🖥",
    color: "from-purple-500 to-pink-400",
    skills: ["React JS", "TypeScript", "JavaScript", "HTML", "CSS", "Unity"],
  },
  {
    label: "Backend",
    icon: "⚙️",
    color: "from-emerald-500 to-teal-400",
    skills: ["Firebase", "GCP", "Node.js", "REST API", "Go", "Python"],
  },
  {
    label: "Database",
    icon: "🗄",
    color: "from-orange-500 to-amber-400",
    skills: ["PostgreSQL", "MongoDB", "Firebase DB", "ElasticSearch"],
  },
  {
    label: "DevOps & Cloud",
    icon: "☁️",
    color: "from-sky-500 to-blue-400",
    skills: ["AWS (EC2, S3)", "GCP", "CI/CD", "CircleCI", "Nginx", "Docker"],
  },
  {
    label: "Tools",
    icon: "🛠",
    color: "from-rose-500 to-red-400",
    skills: ["Git", "JIRA", "Stripe", "Paystack", "Cloudflare", "Postman"],
  },
];

// ─── Testimonials ────────────────────────────────────────────────────────────

export type Testimonial = {
  id: number;
  name: string;
  role: string;
  company: string;
  image?: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Jack Hunter",
    role: "CEO and Founder",
    company: "Showing Guide and RealAssist.AI",
    image: "/testimonials/jack.png",
    quote:
      "Eshetu's unique combination of creativity, diligence, and technical expertise has been instrumental in developing and optimizing our mobile platforms. He possesses a deep understanding of both Android and iOS platforms, and his talent for problem-solving has resulted in effective and user-friendly applications. One of the things that sets Eshetu apart is his unwavering commitment to quality. His meticulous attention to detail, coupled with a relentless drive for perfection, has resulted in high-quality mobile applications that have been pivotal to our companies' successes. But his technical prowess is just the tip of the iceberg. Eshetu is a superb team player, always fostering a positive and collaborative work environment. His dedication, positive attitude, and ability to work under pressure have made him an invaluable asset to our teams. What strikes me most about Eshetu is his continual thirst for knowledge. He consistently seeks to enhance his skills and stay up-to-date with industry trends, which not only makes him a highly skilled developer but also a forward-thinking innovator. I wholeheartedly endorse Eshetu for any mobile development position, as his blend of skills, professional demeanor, and an unyielding desire to achieve excellence is rare. I am confident that he will bring the same dedication and diligence to any team lucky enough to have him.",
  },
  {
    id: 2,
    name: "Dane Mackier",
    role: "Flutter, Dart Google Developer Expert (GDE)",
    company: "Creator of FilledStacks",
    image: "/testimonials/dane.png",
    quote:
      "Eshetu has worked directly with me as well as other FilledStacks team members that has over a decade of experience in building software. The discussions, ideas and processes we exposed him to paid off quickly when we could start relying on him to complete certain tasks at hand. Not a lot of Junior developers are exposed to kind and thoughtful leadership due to the pressures felt in certain types of companies, but I am very happy that I could work directly with Eshetu to see and monitor his growth. By the end of his time at FilledStacks we were not on daily checking terms anymore. He had grown into a space where he was managing his time and aiming to improve as a competent second in charge in one of our projects. If you're looking for a team member that you can rely on when things need to get done, someone that's willing to try something even if it's not \"best practice\" with a strong push to get work done then Eshetu will be a good fit for your team.",
  },
  {
    id: 3,
    name: "Isaac Adariku",
    role: "Flutter, Dart Google Developer Expert (GDE)",
    company: "Reflection.app",
    image: "/testimonials/isaac.png",
    quote:
      "I have had the pleasure of working with Eshetu as a Software Engineer using Flutter for the past few years and can confidently say that he is a valuable asset to any team. Not only is he a skilled engineer, but he is also a strong communicator, a true friend, and a great colleague. Eshetu has the rare ability to turn complex ideas into easily understandable explanations, which has greatly benefited our team and our projects. He is also a true team player, always willing to lend a helping hand and go above and beyond to ensure the success of our projects. In addition to his technical skills, Eshetu has a strong work ethic and is always striving to improve. I have no doubt that he will continue to excel in his career and be a valuable asset to any team he joins. I highly recommend Eshetu for any opportunity and am confident that he will be a 10x Flutter Engineer wherever he goes.",
  },
];

// Featured skills for hero/about section
export const topSkills = [
  "Flutter",
  "Dart",
  "iOS",
  "Android",
  "Firebase",
  "TypeScript",
];

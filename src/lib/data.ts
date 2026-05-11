export const profile = {
  name: "Md. Shahin Bashar",
  role: "Senior Software Engineer I",
  company: "Brain Station 23 PLC",
  email: "sbiitju@gmail.com",
  github: "https://github.com/shahinbashar",
  location: "Bangladesh",
  bio: "Passionate Mobile App Developer with expertise in Flutter and Native Android. Years of professional experience crafting robust, user-centered solutions. Proficient in OOP, Git, and Agile methodologies. Skilled in wearable device integration. Committed to continuous improvement, effective collaboration, and delivering high-quality, innovative applications.",
} as const;

export const technicalSkills = [
  { name: "Flutter", level: 9 },
  { name: "Dart", level: 9 },
  { name: "Android", level: 9 },
  { name: "Git", level: 9 },
  { name: "Kotlin", level: 8 },
  { name: "Java", level: 8 },
  { name: "Jetpack", level: 8 },
  { name: "JavaScript", level: 7 },
] as const;

export const professionalSkills = [
  { name: "Ownership", level: 9, tag: "Expert" },
  { name: "Team Work", level: 9, tag: "Expert" },
  { name: "Communications", level: 8, tag: "Advanced" },
] as const;

export const education = {
  degree: "B.Sc in Computer Science & Engineering",
  school: "Jahangirnagar University",
  year: "2022",
} as const;

export const training = [
  "Certificate in Mobile Application Development — Android, Skills for Employment Investment Program (SEIP) @ BITM",
] as const;

export const experience = [
  {
    role: "Senior Software Engineer I",
    org: "Brain Station 23 PLC",
    period: "Dec 2025 — Present",
  },
  {
    role: "Software Engineer II",
    org: "Brain Station 23 PLC",
    period: "Jan 2024 — Dec 2025",
  },
  {
    role: "Software Engineer I",
    org: "Brain Station 23 PLC",
    period: "Mar 2022 — Dec 2023",
  },
  {
    role: "Developer",
    org: "CRID USA",
    period: "Sep 2021 — Feb 2022",
  },
] as const;

export type Project = {
  title: string;
  tech: string[];
  period: string;
  summary: string;
  highlights: string[];
  link?: string;
};

export const projects: Project[] = [
  {
    title: "Choice Legacy — Beauty & Personal Care App",
    tech: ["Flutter", "Riverpod", "Shopify", "GraphQL"],
    period: "Jul 2025 — Present",
    summary:
      "Beauty & personal care commerce app delivering a seamless shopping experience, product authenticity verification, and educational content. Focus on user-friendly design, smooth navigation, and engaging features that strengthen brand presence and build a loyal customer base.",
    highlights: [
      "Led core app development from architecture to feature implementation",
      "Designed key features for performance, scalability, and UX",
      "Mentored team members with technical guidance and best practices",
      "Aligned development with brand goals and user needs",
    ],
  },
  {
    title: "PrimePay — Corporate Payment Platform (Prime Bank)",
    tech: ["Flutter", "Riverpod"],
    period: "Oct 2024 — Mar 2025",
    summary:
      "Desktop-based corporate payment platform enabling instant VAT, VDS, Excise, and Import duty payments. Features VDS confirmation with BIN holder details, real-time and bulk BIN validation, 24/7 online payment initiation, account-to-account fund transfer, and corporate MIS access.",
    highlights: [
      "Developed and maintained Flutter modules for the platform",
      "Implemented tax workflows, real-time BIN validation, secure fund transfer",
      "Integrated API services for accurate, efficient financial transactions",
      "Ensured compliance with banking security and data protection standards",
    ],
  },
  {
    title: "Quiet Lawn — Eco-Friendly Lawn Care Service",
    tech: ["Flutter", "Dart", "Riverpod"],
    period: "Mar 2025 — Jul 2025",
    summary:
      "Digital platform for an eco-friendly lawn care service in Longs, SC that uses battery-powered equipment for a cleaner, quieter experience. Streamlines scheduling, communication, and service management so customers get more time for what matters.",
    highlights: [
      "Built job creation flow for scheduling and managing services",
      "Integrated secure payment processing",
      "Added AI-powered audio feature for accessibility",
      "Delivered a clean, user-friendly, efficient platform",
    ],
  },
  {
    title: "Shanta EasyX",
    tech: ["Flutter", "Dart", "Bloc"],
    period: "Jul 2024 — Oct 2024",
    summary:
      "Mobile and web app for stock market investors offering cutting-edge market analysis and stunning portfolio visualization, with intuitive insights at your fingertips.",
    highlights: [
      "Architecture design and feature implementation",
      "Bug fixing and experimentation with new technology",
    ],
    link: "https://www.shantasecurities.com/",
  },
  {
    title: "Chamak Sales Associate",
    tech: ["Flutter", "Bloc", "Clean Architecture"],
    period: "May 2024 — Jul 2024",
    summary:
      "Rural distribution platform connecting distributors, wholesalers, shop owners, logistics, and delivery personnel in a single virtual network. Boosted distribution efficiency by 50% by leveraging underutilized assets.",
    highlights: [
      "End-to-end ownership from market research to deployment",
      "Order processing and fulfilment efficiency",
    ],
  },
  {
    title: "GPL MSFA",
    tech: [
      "Jetpack Compose",
      "Clean Architecture",
      "Retrofit",
      "Room",
      "LiveData",
      "Dagger",
      "Coroutines",
      "Material 3",
      "OkHttp",
      "Navigation",
    ],
    period: "Mar 2023 — Jul 2023",
    summary:
      "Offline-first mobile Sales Force Automation app for General Pharmaceuticals Ltd. Heavy memory optimization, low-config device compatibility, and native language support. Thousands of concurrent users running medico-marketing operations.",
    highlights: [
      "Offline-first architecture with heavy memory optimization",
      "GPS-aware activity tracking for sales order and delivery",
      "Native language support and enhanced UX",
    ],
  },
];

export const achievements = [
  {
    title: "Champion — Software Exhibition 2020",
    event: "3rd UAP CSE Software & Hardware Carnival",
    date: "Jan 2020",
    detail:
      "Led university team to Champion among 22 universities, showcasing innovation and teamwork at a national-level competition.",
  },
  {
    title: "Champion — Project Showcasing 2019",
    event: "IEEE Day @ Jahangirnagar University",
    date: "Mar 2019",
    detail:
      "Won Champion for a solo project, standing out among participants from multiple universities for innovation and execution.",
  },
] as const;

export const englishSkills = [
  { name: "Speaking", level: 4 },
  { name: "Writing", level: 5 },
  { name: "Listening", level: 4 },
  { name: "Reading", level: 4 },
] as const;

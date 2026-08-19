/**
 * Single source of truth for the portfolio.
 * Update this file to change site content, contact details, and social links.
 * Leave email, GitHub, LinkedIn, and site.url empty until you have real values.
 */

export type NavLink = {
  href: string;
  label: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export const portfolio = {
  name: "Reiji Kurosawa",
  firstName: "Reiji",
  location: "Kyoto, Japan",
  availability: "Open to Remote Opportunities",
  roles: [
    "Software Architect",
    "Full-Stack Developer",
    "AI Engineer",
  ] as const,
  secondaryExpertise: [
    "Android Development",
    "Game Development",
    "Blockchain",
    "Decentralized AI",
    "AI/LLM Integration",
    "Product Design",
  ] as const,
  hero: {
    statement:
      "I architect and build intelligent software products from idea to production.",
    paragraph:
      "I work across software architecture, full-stack development, AI, mobile applications, gaming, and blockchain to turn complex technical ideas into practical, scalable products.",
  },
  photos: {
    hero: "/images/reiji-hero.png",
    portrait: "/images/reiji-portrait.png",
    about: "/images/reiji-about.png",
  },
  about: {
    heading: "Engineering across systems, products, and intelligence.",
    paragraphs: [
      "I'm a software engineer focused on building products that sit at the intersection of software architecture, artificial intelligence, mobile systems, gaming, and blockchain.",
      "My experience spans full-stack development, Android applications, game programming, AI-powered products, decentralized systems, and product design.",
      "I enjoy taking complex ideas and turning them into systems that are technically sound, usable, and capable of scaling.",
      "My strongest work happens when I can think beyond an isolated feature and understand how the entire product should work—from architecture and backend infrastructure to user experience and intelligent behavior.",
    ],
    highlights: [
      { label: "Based in", value: "Kyoto, Japan" },
      { label: "Education", value: "B.Eng, Ritsumeikan University" },
      { label: "Focus", value: "Architecture, AI, and product systems" },
      { label: "Open to", value: "Remote collaboration" },
    ],
  },
  expertise: [
    {
      title: "Software Architecture",
      description:
        "System design, application architecture, technical decision-making, scalability, maintainability, and end-to-end engineering ownership.",
      icon: "architecture",
    },
    {
      title: "Artificial Intelligence",
      description:
        "AI-powered applications, LLM workflows, AI model integration, adaptive systems, and intelligent product experiences.",
      icon: "ai",
    },
    {
      title: "Full-Stack Engineering",
      description:
        "Building complete web applications across frontend, backend, APIs, databases, application logic, and deployment.",
      icon: "fullstack",
    },
    {
      title: "Mobile Engineering",
      description:
        "Android application development, mobile product architecture, application logic, AI integration, and user-focused experiences.",
      icon: "mobile",
    },
    {
      title: "Game Development",
      description:
        "Game systems, interactive experiences, gameplay logic, responsive interfaces, and product experimentation.",
      icon: "game",
    },
    {
      title: "Blockchain & Decentralized AI",
      description:
        "Blockchain backends, token-based systems, decentralized applications, Bittensor integration, and decentralized AI infrastructure.",
      icon: "blockchain",
    },
  ] as const,
  techStack: [
    {
      category: "Languages",
      items: ["Python", "C++", "TypeScript", "JavaScript", "Rust"],
    },
    {
      category: "Backend / Web",
      items: [
        "Node.js",
        "Next.js",
        "React",
        "REST APIs",
        "Backend Architecture",
      ],
    },
    {
      category: "AI",
      items: [
        "LLM Applications",
        "AI Model Integration",
        "AI Workflows",
        "Intelligent Applications",
        "Decentralized AI",
      ],
    },
    {
      category: "Mobile",
      items: ["Android", "Mobile Application Architecture"],
    },
    {
      category: "Blockchain",
      items: [
        "Blockchain Development",
        "Bittensor",
        "Token Systems",
        "Decentralized Applications",
      ],
    },
    {
      category: "Architecture",
      items: [
        "System Design",
        "Software Architecture",
        "API Design",
        "Scalable Applications",
        "Product Architecture",
      ],
    },
  ] as const,
  featuredProject: {
    title: "AI-Powered Android Game with Bittensor Integration",
    image: "/images/projects/bittensor-android.png",
    category: [
      "AI",
      "Android",
      "Game Development",
      "Blockchain",
      "Decentralized AI",
    ],
    description: [
      "Designed and developed an AI-powered Android game that combines adaptive gameplay with decentralized AI infrastructure.",
      "The application integrates with the Bittensor blockchain to support decentralized AI capabilities and token-based reward mechanisms.",
      "The project required end-to-end engineering across multiple technical layers, including the AI model, Android application, game logic, and blockchain backend.",
    ],
    architecture: [
      { id: "user", label: "User" },
      { id: "android", label: "Android Game" },
      { id: "ai", label: "AI / Adaptive Gameplay Engine" },
      { id: "backend", label: "Application Backend" },
      { id: "bittensor", label: "Bittensor Network" },
      { id: "rewards", label: "Token-Based Rewards" },
    ],
    highlight: "End-to-End Ownership",
    points: [
      "AI-driven adaptive gameplay",
      "Bittensor decentralized AI integration",
      "Cross-stack implementation spanning mobile, AI, game systems, and blockchain",
    ],
  },
  projects: [
    {
      title: "Interactive Product Engineering",
      subtitle: "Gumi Inc.",
      image: "/images/projects/interactive-products.png",
      category: ["Full-Stack", "Game Development"],
      description:
        "Worked across full-stack engineering and game development, contributing to product features and technical implementation.",
    },
    {
      title: "AI-Powered Android Applications",
      subtitle: "Earlier Experience",
      image: "/images/projects/ai-android.png",
      category: ["AI", "Android"],
      description:
        "Worked on Android applications and AI-powered mobile experiences while developing deeper expertise across application architecture and intelligent software.",
    },
  ] as const,
  experience: [
    {
      role: "Full-Stack Developer / Game Developer",
      organization: "Gumi Inc.",
      period: "2024",
      description:
        "Worked across full-stack engineering and game development, contributing to product features and technical implementation.",
      highlights: [
        "Built and supported product functionality across technical and creative requirements",
        "Applied software engineering and game programming principles to interactive user experiences",
        "Worked across implementation stages from concept through delivery",
      ],
    },
    {
      role: "Junior AI & Android Developer",
      organization: "Earlier Experience",
      period: "",
      description:
        "Worked on Android applications and AI-powered mobile experiences while developing deeper expertise across application architecture and intelligent software.",
      highlights: [
        "Integrated AI functionality into Android applications",
        "Worked on application logic, debugging, and iterative product improvement",
        "Collaborated on technical problem-solving across mobile and AI systems",
      ],
    },
  ] as const,
  philosophy: [
    {
      title: "Architecture Before Complexity",
      description:
        "Good architecture should make future development easier, not more complicated.",
    },
    {
      title: "Build for the Product",
      description:
        "Technology decisions should serve the user and business rather than exist only for technical elegance.",
    },
    {
      title: "Own the Whole System",
      description:
        "Understanding how frontend, backend, infrastructure, AI, and user experience interact leads to better engineering decisions.",
    },
    {
      title: "Learn Fast",
      description:
        "Modern engineering evolves quickly. I value the ability to understand new technologies, evaluate them critically, and apply them where they create real value.",
    },
  ] as const,
  strengths: [
    "Creative engineering",
    "Technical problem-solving",
    "Cross-functional teamwork",
    "Rapid learning",
    "Product thinking",
    "Trust and reliability",
    "User-centered thinking",
    "End-to-end ownership",
  ] as const,
  interests: [
    "Artificial Intelligence",
    "Decentralized AI",
    "Blockchain",
    "Gaming",
    "Entertainment",
    "Healthcare",
    "Intelligent Mobile Products",
  ] as const,
  education: [
    {
      school: "Ritsumeikan University",
      credential: "Bachelor of Engineering",
      focus: "Artificial Intelligence & Software Engineering",
      period: "2018–2022",
      location: "Kyoto, Japan",
    },
    {
      school: "Kyoto Municipal Horikawa High School",
      credential: "General Studies",
      focus: "",
      period: "2015–2018",
      location: "",
    },
  ] as const,
  collaboration: {
    heading: "Let's build something meaningful.",
    paragraphs: [
      "I'm interested in technically ambitious products where architecture, engineering, and product thinking matter.",
      "I'm particularly interested in opportunities involving AI, intelligent applications, SaaS, mobile products, gaming, blockchain, or decentralized systems.",
    ],
    openTo: [
      "Software Architect opportunities",
      "Senior engineering roles",
      "AI engineering opportunities",
      "Startup teams",
      "Technical leadership",
      "Founder-level collaboration",
      "Remote opportunities",
    ],
  },
  contact: {
    heading: "Have an interesting problem to solve?",
    paragraph:
      "Whether you're building a startup, assembling an engineering team, or exploring an ambitious technical idea, I'm always interested in meeting people working on meaningful products.",
    /**
     * Add an email to enable mailto CTAs.
     * Example: "hello@example.com"
     */
    email: "kurosawa.reiji7007@gmail.com",
    /**
     * Optional profile URLs. Leave empty until they should appear.
     * Example: "https://github.com/username"
     */
    github: "",
    /**
     * Example: "https://www.linkedin.com/in/username"
     */
    linkedin: "",
  },
  site: {
    title: "Reiji Kurosawa | Software Architect & AI Engineer",
    description:
      "Portfolio of Reiji Kurosawa, a Software Architect, Full-Stack Developer, and AI Engineer specializing in intelligent applications, mobile systems, gaming, blockchain, and decentralized AI.",
    /**
     * Production URL used for Open Graph, sitemap, and canonical tags.
     * Example: "https://your-domain.com"
     */
    url: "https://reiji-portfolio.vercel.app",
  },
  nav: [
    { href: "/#about", label: "About" },
    { href: "/#experience", label: "Experience" },
    { href: "/#projects", label: "Projects" },
    { href: "/#expertise", label: "Expertise" },
    { href: "/#contact", label: "Contact" },
  ] satisfies NavLink[],
} as const;

export function getTalkHref(): string {
  if (!portfolio.contact.email) {
    return "/#contact";
  }

  const subject = encodeURIComponent("Let's talk");
  return `mailto:${portfolio.contact.email}?subject=${subject}`;
}

export function getSocialLinks(): SocialLink[] {
  const links: SocialLink[] = [];

  if (portfolio.contact.github) {
    links.push({ label: "GitHub", href: portfolio.contact.github });
  }

  if (portfolio.contact.linkedin) {
    links.push({ label: "LinkedIn", href: portfolio.contact.linkedin });
  }

  return links;
}

export function getSiteUrl(): string {
  return (
    portfolio.site.url ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    "http://localhost:3000"
  );
}

export const roleLine = portfolio.roles.join(" · ");

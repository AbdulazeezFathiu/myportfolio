export type Project = {
  name: string;
  description: string;
  tech: string[];
  status?: string;
  links?: {
    source?: string;
    demo?: string;
  };
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location?: string;
  highlights: string[];
};

export type SkillCategory = {
  category: string;
  skills: string[];
};

export const profile = {
  name: "Fathiu Azeez",
  title: "Backend Engineer · Full-Stack Developer",
  tagline:
    "I build APIs, database-backed services, and practical AI-enabled applications.",
  email: "fathiuabdulazeez@gmail.com",
  github: "https://github.com/AbdulazeezFathiu",
  location: "Remote",
};

export const bio = [
  "I work primarily with Python, FastAPI, Django, PostgreSQL, and Redis. My focus is backend engineering: building APIs, working with data, and making services dependable.",
  "Recent work includes an AI API cost gateway with request accounting and budget controls, and a movie discovery API with search, authentication, recommendations, and NLP components.",
  "I also build full-stack interfaces when a project needs them, using TypeScript, React, and Next.js.",
];

export const skills: SkillCategory[] = [
  {
    category: "Backend",
    skills: ["Python", "FastAPI", "Django REST Framework", "REST APIs", "Node.js", "Celery", "Redis"],
  },
  {
    category: "Databases",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "SQLAlchemy", "Alembic"],
  },
  {
    category: "Frontend",
    skills: ["TypeScript", "JavaScript", "Next.js", "React"],
  },
  {
    category: "Tools & Practices",
    skills: ["Git", "GitHub", "Docker basics", "API authentication", "JWT", "pytest", "Vercel", "Render"],
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "Assistant Database Administrator",
    company: "Lens Polytechnic",
    period: "2025–Present",
    highlights: [
      "Supported database operations for the Management Information System (MIS), including backups, access control, and troubleshooting.",
      "Assisted with database monitoring, maintenance, and information-system reliability.",
    ],
  },
  {
    role: "Freelance Software Engineer",
    company: "Remote",
    period: "2023–Present",
    highlights: [
      "Built full-stack applications, backend APIs, and database-backed features for client projects.",
      "Worked with Python, Node.js, TypeScript, PostgreSQL, and MongoDB.",
    ],
  },
];

export const projects: Project[] = [
  {
    name: "AI API Cost Gateway",
    description:
      "A mock-provider API gateway with project API keys, Redis rate limiting, budget reservations, response caching, and request-usage logs. Includes a Next.js playground with token estimates and a separate public-demo rate limiter. Deployed with Vercel, Render, and Neon PostgreSQL.",
    tech: ["Python", "FastAPI", "PostgreSQL", "Redis", "Next.js", "TypeScript"],
    status: "Live mock demo",
    links: {
      demo: "https://ai-api-cost-gateway-ap9r.vercel.app/",
    },
  },
  {
    name: "Movie Discovery & Recommendation API",
    description:
      "A Django REST API for movie discovery with search, filters, sorting, pagination, JWT authentication, reviews, watchlists, and watched-movie tracking. Integrates TMDB metadata and includes recommendation and sentence-embedding-based semantic search components under continued testing.",
    tech: ["Python", "Django REST Framework", "PostgreSQL", "JWT", "TMDB", "NLP"],
    status: "In development",
  },
  {
    name: "Ayo — Quantitative Trading System",
    description:
      "Quantitative trading system with walk-forward validation and integrity and custody controls.",
    tech: ["Python"],
  },
  {
    name: "Medula — B2B AI Platform",
    description:
      "Invoice-collection workflows with automated outreach, escalation, and background processing.",
    tech: ["Python", "FastAPI", "Celery", "React"],
  },
  {
    name: "Cortex — AI Agent Memory Server",
    description:
      "MCP-based memory service for extracting, ranking, and recalling information for AI agents.",
    tech: ["Python", "FastAPI", "MCP"],
  },
];

export const education = [
  {
    degree: "Master of Information Technology",
    school: "Ladoke Akintola University of Technology (LAUTECH)",
    period: "Expected 2027",
  },
  {
    degree: "B.Sc. Computer Science",
    school: "Summit University",
    period: "2025",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

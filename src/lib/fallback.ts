import type { Certificate, Experience, Project, Settings } from "./data";

export const FALLBACK_SETTINGS: Settings = {
  email: "workaryan599@gmail.com",
  github: "https://github.com/gupta-aryan05",
  linkedin: "https://www.linkedin.com/in/aryan-gupta-27403b37a/",
  location: "Ambala, India",
  photo: "",
  resume: "",
};

export const FALLBACK_PROJECTS: Project[] = [
  {
    id: "civic-bridge-ai",
    title: "CivicBridge AI",
    category: "AI & Civic Systems",
    description:
      "AI-powered civic assistance platform that converts unstructured citizen complaints (text and photos) into structured, Zod-verified, actionable civic drafts using Google Gemini.",
    tags: ["React", "Node.js", "Express", "Google Gemini", "Zod", "Vite"],
    github: "https://github.com/gupta-aryan05/civic-bridge-ai",
    demo: "",
    image: "",
  },
  {
    id: "raahi-ai-explore-local",
    title: "RAAHI",
    category: "Travel & Heritage AI",
    description:
      "AI-powered gamified local tourism and heritage discovery platform featuring mystery quests, grounded quizzes, XP/badges, Google Maps integration, and Gemini-generated trails.",
    tags: ["TypeScript", "React", "Node.js", "Google Gemini", "Google Maps"],
    github: "https://github.com/gupta-aryan05/raahi-ai-explore-local",
    demo: "",
    image: "",
  },
  {
    id: "routelab",
    title: "RouteLab",
    category: "Algorithms & Visualization",
    description:
      "Interactive algorithm workbench and visualizer for pathfinding (BFS, DFS, Dijkstra, A*) and sorting algorithms on editable weighted terrains with step-by-step playback.",
    tags: ["JavaScript", "Canvas", "HTML/CSS", "Algorithms"],
    github: "https://github.com/gupta-aryan05/routelab",
    demo: "https://gupta-aryan05.github.io/routelab/",
    image: "",
  },
  {
    id: "guardiango-stay-connected",
    title: "GuardianGo",
    category: "Personal Safety & AI",
    description:
      "AI-powered personal safety companion combining real-time Geolocation tracking, journey safety check-in timers, missed check-in detection, and emergency trusted-contact alerts.",
    tags: ["TypeScript", "React", "Tailwind CSS", "Geolocation API", "Gemini AI"],
    github: "https://github.com/gupta-aryan05/guardiango-stay-connected",
    demo: "https://journey-guardian-go.lovable.app",
    image: "",
  },
  {
    id: "study-pilot-ai",
    title: "Study Pilot AI",
    category: "EdTech & Productivity",
    description:
      "AI-powered study planner built with React, Express.js, and Groq AI to organize subjects, generate intelligent weekly study plans, and track study schedules.",
    tags: ["React", "Express.js", "Node.js", "Groq AI", "Vite"],
    github: "https://github.com/gupta-aryan05/Study-Pilot-AI",
    demo: "https://study-pilot-ai-rho.vercel.app",
    image: "",
  },
  {
    id: "excuss-gen",
    title: "Excuss Gen",
    category: "Generative AI Utility",
    description:
      "AI-powered web application that generates natural, professional, and creative excuses for academic, office, medical, and meeting situations.",
    tags: ["TypeScript", "React", "Vite", "Tailwind CSS", "AI"],
    github: "https://github.com/gupta-aryan05/excuss-gen",
    demo: "https://excuss-gen.lovable.app",
    image: "",
  },
  {
    id: "sawra-care-hub",
    title: "Sawra Care Hub",
    category: "Web Product & Ordering",
    description:
      "Modern TypeScript and React web application featured on GitHub with a live interactive preview.",
    tags: ["TypeScript", "React", "Vite", "Tailwind CSS"],
    github: "https://github.com/gupta-aryan05/sawra-care-hub",
    demo: "https://preview--sawra-smooth-orders.lovable.app/",
    image: "",
  },
  {
    id: "aryan-portfolio",
    title: "Aryan Portfolio",
    category: "Creative Web & 3D Motion",
    description:
      "My personal portfolio featuring a scroll-linked moonlit shrine canvas scene, a 4,570-particle 3D golden sphere, a depth-of-field repository gallery, and verified credentials.",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Canvas", "Motion"],
    github: "https://github.com/gupta-aryan05/aryan-portfolio",
    demo: "https://aryan-portfolio-navy.vercel.app",
    image: "",
  },
];

export const FALLBACK_CERTS: Certificate[] = [
  {
    id: "claude-code-in-action",
    title: "Claude Code in action",
    issuer: "Claude Academy (Anthropic)",
    issueDate: "2026-12-17",
    credentialId: "059ce92fa242e937401dede9195fa2f0",
    verifyUrl: "https://academy.claude.com/verify/059ce92fa242e937401dede9195fa2f0",
    file: "/certs/claude-code-in-action.png",
    fileType: "image",
  },
  {
    id: "c81e800c76bc",
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte (via Forage)",
    issueDate: "2026-12-17",
    credentialId: "6b23a73e70c06935393947b6",
    verifyUrl: "",
    file: "/certs/deloitte-data-analytics.png",
    fileType: "image",
  },
  {
    id: "1a75697b894b",
    title: "InnovaThon – Certificate of Participation",
    issuer: "Nimblux (Unstop)",
    issueDate: "",
    credentialId: "",
    verifyUrl: "",
    file: "/certs/f916980be77b4c1eb497d433617df376.png",
    fileType: "image",
  },
  {
    id: "b8efaa9fecaa",
    title: "Space and Beyond: Ideathon 2026 (Shunya 2026)",
    issuer: "Netaji Subhash University of Technology (Unstop)",
    issueDate: "",
    credentialId: "",
    verifyUrl: "",
    file: "/certs/98eab618f27b4d038b85ffdfd033fc81.png",
    fileType: "image",
  },
  {
    id: "e66f71f9a5a9",
    title: "CodeStorm 2026 – Certificate of Participation",
    issuer: "Dept. of CSE, MMEC × Unstop",
    issueDate: "",
    credentialId: "MMEC/26-27/S/015/95",
    verifyUrl: "",
    file: "/certs/477a6c212f954ecb9d5c2ef9631a7a0e.png",
    fileType: "image",
  },
  {
    id: "20a8341a2c6a",
    title: "PromptWars x GDGoC MM(DU)",
    issuer: "Google Developer Groups on Campus, MM(DU)",
    issueDate: "2026-08-19",
    credentialId: "MMEC/26-27/A/004/66",
    verifyUrl: "",
    file: "/certs/86652aad219043728a21c376fb2977cc.png",
    fileType: "image",
  },
  {
    id: "712e5c110334",
    title: "Microsoft Documentation Lab Workshop",
    issuer: "Proto-X Vision, MM(DU) with Microsoft",
    issueDate: "2026-07-29",
    credentialId: "SOC/26-27/P/004",
    verifyUrl: "",
    file: "/certs/fbf0c43d1d5545628131325cd99882f7.png",
    fileType: "image",
  },
];

export const FALLBACK_EXPERIENCE: Experience[] = [];

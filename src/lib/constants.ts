export const APP_NAME = "Vidatech Industries";
export const APP_TAGLINE = "Learn. Build. Innovate. Grow.";

export const SERVICES = [
  { id: "webdev", title: "Web Development", description: "Modern, fast, and scalable websites, landing pages, and business portals tailored for growth.", icon: "Globe" },
  { id: "digitalservices", title: "Kenyan Digital Services", description: "Expert assistance with KRA iTax/eTIMS, eCitizen, NTSA, HELB, and Business Registration Service (BRS).", icon: "Shield" },
  { id: "software", title: "Software Solutions", description: "Custom software, automation tools, and digital systems tailored to your needs.", icon: "Code" },
  { id: "ai", title: "AI Integration", description: "Custom AI solutions, intelligent automation, and chatbots for your business.", icon: "Brain" },
  { id: "cybersecurity", title: "Cybersecurity", description: "Protecting your systems, networks, and data from digital threats.", icon: "Shield" },
  { id: "wifi", title: "Networking & WiFi", description: "Network setup, hotspot management, and reliable connectivity solutions.", icon: "Wifi" },
  { id: "repair", title: "IT Support & Repair", description: "Hardware and software troubleshooting, upgrades, and technical support.", icon: "Wrench" },
  { id: "datasci", title: "Data & Analytics", description: "Turning raw data into actionable insights, dashboards, and business decisions.", icon: "BarChart" },
  { id: "training", title: "Tech Skills Training", description: "Practical, project-based coding and digital skills training for all levels.", icon: "BookOpen" },
];

export const PROJECTS = [
  { id: "vidatech-ai", title: "VidaTech AI Assistant", description: "A JARVIS-style AI assistant with voice transcription, text-to-speech, image search, and streaming chat. Built with Electron, Flask, and ElevenLabs.", tags: ["AI", "Python", "Flask", "Electron", "ElevenLabs"], status: "Live" },
  { id: "vidatech-industries", title: "Vidatech Industries Platform", description: "This platform — a full-stack web application with a secure personal file vault, service showcase, and project portfolio. Built with Next.js and Convex.", tags: ["Next.js", "Convex", "TypeScript", "Tailwind"], status: "In Progress" },
  { id: "paystack-app", title: "Paystack Payment Integration", description: "A full-stack web application with Paystack payment integration, PostgreSQL database, and Next.js frontend for seamless digital transactions.", tags: ["Next.js", "Flask", "PostgreSQL", "Paystack", "Supabase"], status: "In Progress" },
];

export const VAULT_SESSION_KEY = "vault_session";
export const VAULT_SESSION_DURATION_MS = 1000 * 60 * 60;
export const MAX_FILE_SIZE_MB = 100;
export const ALLOWED_FILE_TYPES = ["*"];


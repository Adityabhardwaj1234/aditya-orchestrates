export const SITE = {
  brand: "ADITYA — ORCHESTRATES",
  shortBrand: "A—O",
  eyebrow: "PERSONAL DIGITAL PRESENCE · 2026",
  owner: "Aditya Bhardwaj",
  handle: "aditya.agentic",
  tagline: "Engineering Autonomy.",
  heroSupporting:
    "I explore and build intelligent systems where AI agents, software engineering, and orchestration converge.",
  positioning: [
    "AI Systems Builder",
    "Agentic Engineering",
    "Multi-Agent Orchestration",
    "AI-Native Software",
  ],
  socials: {
    instagram: {
      label: "Instagram",
      handle: "@aditya.bhardwaj17",
      url: "https://instagram.com/aditya.bhardwaj17",
    },
    github: {
      label: "GitHub",
      handle: "Adityabhardwaj1234",
      url: "https://github.com/Adityabhardwaj1234",
    },
  },
  /**
   * Optional future contact channels.
   * Left intentionally unset per finalized spec ("Instagram and GitHub only").
   * Set to strings later to enable automatically in the Contact section.
   */
  optional: {
    email: null as string | null,
    linkedin: null as string | null,
    x: null as string | null,
  },
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://aditya-orchestrates.vercel.app",
};

export const NAV_ITEMS = [
  { id: "about", label: "About", index: "01" },
  { id: "ecosystem", label: "Ecosystem", index: "02" },
  { id: "projects", label: "Projects", index: "03" },
  { id: "philosophy", label: "Philosophy", index: "04" },
  { id: "workflow", label: "Workflow", index: "05" },
  { id: "journey", label: "Journey", index: "06" },
  { id: "exploring", label: "Exploring", index: "07" },
] as const;

export const SECTION_ORDER = [
  { id: "hero", label: "Origin", index: "00" },
  ...NAV_ITEMS,
  { id: "contact", label: "Contact", index: "08" },
] as const;

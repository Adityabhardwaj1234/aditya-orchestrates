export type EcosystemCategoryId =
  | "ai-agent"
  | "ai-engineering"
  | "environments"
  | "infrastructure"
  | "exploration";

export type UsageMode = "Applied in repos" | "Active workflow" | "Exploring";

export interface EcosystemCategory {
  id: EcosystemCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  ringRadius: number;
}

export interface EcosystemNode {
  id: string;
  label: string;
  category: EcosystemCategoryId;
  usage: UsageMode;
  role: string;
  relatedProjects: { label: string; slug?: string }[];
  relatedNodes: string[];
  /** Normalized SVG constellation coordinates inside 1000 x 620 viewBox */
  x: number;
  y: number;
  primary?: boolean;
}

export const ECOSYSTEM_CATEGORIES: EcosystemCategory[] = [
  {
    id: "ai-agent",
    label: "AI & Agent Development",
    shortLabel: "Agents",
    description: "Models, agent SDKs, and coding-agent runtimes used to design and build workflows.",
    ringRadius: 120,
  },
  {
    id: "ai-engineering",
    label: "AI Engineering",
    shortLabel: "Systems",
    description: "Architectural disciplines focused on reliability, context, orchestration, and evaluation.",
    ringRadius: 215,
  },
  {
    id: "environments",
    label: "Development Environments",
    shortLabel: "Environments",
    description: "Agentic IDEs and editors where specs, code, and autonomous sessions live.",
    ringRadius: 270,
  },
  {
    id: "infrastructure",
    label: "Infrastructure & Integrations",
    shortLabel: "Infra",
    description: "Languages, frameworks, hosting, and source platforms backing runnable software.",
    ringRadius: 315,
  },
  {
    id: "exploration",
    label: "Exploration & Experimentation",
    shortLabel: "Exploring",
    description: "Local inference tools and emerging open-source ecosystems under active study.",
    ringRadius: 350,
  },
];

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  // Core AI & Agent Development
  {
    id: "google-adk",
    label: "Google ADK",
    category: "ai-agent",
    usage: "Applied in repos",
    role: "Primary framework for hierarchical multi-agent teams, workflow graphs, and structured tool execution.",
    relatedProjects: [
      { label: "ADK Agent Builder", slug: "adk-agent-builder" },
      { label: "AgentX", slug: "agentx" },
      { label: "AgentCity", slug: "agentcity" },
    ],
    relatedNodes: ["gemini", "multi-agent", "agent-arch", "agent-eval", "python"],
    x: 430,
    y: 250,
    primary: true,
  },
  {
    id: "gemini",
    label: "Gemini",
    category: "ai-agent",
    usage: "Applied in repos",
    role: "Core reasoning model paired with ADK agents and scheduled Gemini CLI engineering workflows.",
    relatedProjects: [
      { label: "AgentX", slug: "agentx" },
      { label: "ADK Agent Builder", slug: "adk-agent-builder" },
      { label: "Agentic Lab", slug: "agentic-lab" },
    ],
    relatedNodes: ["google-adk", "tool-calling", "context-mgmt", "agent-eval"],
    x: 565,
    y: 225,
    primary: true,
  },
  {
    id: "claude",
    label: "Claude",
    category: "ai-agent",
    usage: "Active workflow",
    role: "Used for deep architectural reasoning, codebase refactoring, and multi-step engineering reviews.",
    relatedProjects: [{ label: "Agentic Lab", slug: "agentic-lab" }],
    relatedNodes: ["claude-code", "mcp", "context-mgmt", "agent-arch"],
    x: 610,
    y: 325,
  },
  {
    id: "opencode",
    label: "OpenCode",
    category: "ai-agent",
    usage: "Applied in repos",
    role: "Terminal-native agentic environment integrated directly with SkillBridge native installer flows.",
    relatedProjects: [
      { label: "SkillBridge v2", slug: "skillbridge" },
      { label: "OrchestryX", slug: "orchestryx" },
    ],
    relatedNodes: ["mcp", "claude-code", "workflow-auto", "multi-agent"],
    x: 345,
    y: 315,
  },
  {
    id: "claude-code",
    label: "Claude Code",
    category: "ai-agent",
    usage: "Applied in repos",
    role: "Autonomous coding runtime targeted by SkillBridge installers and multi-session workflow experiments.",
    relatedProjects: [
      { label: "SkillBridge v2", slug: "skillbridge" },
      { label: "OrchestryX", slug: "orchestryx" },
    ],
    relatedNodes: ["claude", "opencode", "mcp", "antigravity"],
    x: 695,
    y: 270,
  },
  {
    id: "antigravity",
    label: "Antigravity",
    category: "environments",
    usage: "Active workflow",
    role: "Agentic development workspace supporting multi-step planning, orchestration, verification, and deployment.",
    relatedProjects: [{ label: "AI Engineering OS", slug: "ai-engineering-os" }],
    relatedNodes: ["claude-code", "cursor", "vscode", "multi-agent", "vercel"],
    x: 760,
    y: 365,
    primary: true,
  },

  // AI Engineering Disciplines
  {
    id: "multi-agent",
    label: "Multi-agent orchestration",
    category: "ai-engineering",
    usage: "Applied in repos",
    role: "Coordinating specialized agents via typed DAGs, ownership boundaries, and bounded retries.",
    relatedProjects: [
      { label: "AgentX", slug: "agentx" },
      { label: "ADK Agent Builder", slug: "adk-agent-builder" },
      { label: "OrchestryX", slug: "orchestryx" },
    ],
    relatedNodes: ["google-adk", "agent-arch", "mcp", "workflow-auto", "opencode"],
    x: 495,
    y: 330,
    primary: true,
  },
  {
    id: "agent-arch",
    label: "Agent architectures",
    category: "ai-engineering",
    usage: "Applied in repos",
    role: "Designing supervisor, sequential, parallel, and graph-based routing contracts before writing code.",
    relatedProjects: [
      { label: "ADK Agent Builder", slug: "adk-agent-builder" },
      { label: "AgentCity", slug: "agentcity" },
      { label: "AI Engineering OS", slug: "ai-engineering-os" },
    ],
    relatedNodes: ["google-adk", "multi-agent", "tool-calling", "context-mgmt"],
    x: 500,
    y: 135,
  },
  {
    id: "tool-calling",
    label: "Tool calling",
    category: "ai-engineering",
    usage: "Applied in repos",
    role: "Schema-validated, least-privilege tool boundaries connecting models to real repositories and databases.",
    relatedProjects: [
      { label: "SkillBridge v2", slug: "skillbridge" },
      { label: "ADK Agent Builder", slug: "adk-agent-builder" },
    ],
    relatedNodes: ["mcp", "gemini", "agent-arch", "python"],
    x: 645,
    y: 145,
  },
  {
    id: "mcp",
    label: "MCP",
    category: "ai-engineering",
    usage: "Applied in repos",
    role: "Model Context Protocol powering SkillBridge's lazy stdio JSON-RPC broker for on-demand skill loading.",
    relatedProjects: [
      { label: "SkillBridge v2", slug: "skillbridge" },
      { label: "AgentCity", slug: "agentcity" },
    ],
    relatedNodes: ["tool-calling", "opencode", "claude-code", "context-mgmt", "multi-agent"],
    x: 375,
    y: 165,
    primary: true,
  },
  {
    id: "rag",
    label: "RAG systems",
    category: "ai-engineering",
    usage: "Exploring",
    role: "Investigating layout-aware extraction, semantic chunking, vector retrieval, and citation traceability.",
    relatedProjects: [
      { label: "PDF Parser", slug: "pdf-parser" },
      { label: "AgentX", slug: "agentx" },
    ],
    relatedNodes: ["context-mgmt", "supabase", "python", "ai-apis"],
    x: 265,
    y: 410,
  },
  {
    id: "context-mgmt",
    label: "Context management",
    category: "ai-engineering",
    usage: "Applied in repos",
    role: "Progressive disclosure, active memory caps, and provenance checks preventing context bloat.",
    relatedProjects: [
      { label: "SkillBridge v2", slug: "skillbridge" },
      { label: "AgentX", slug: "agentx" },
    ],
    relatedNodes: ["mcp", "rag", "agent-eval", "claude", "gemini"],
    x: 425,
    y: 420,
  },
  {
    id: "agent-eval",
    label: "Agent evaluation",
    category: "ai-engineering",
    usage: "Applied in repos",
    role: "Offline check suites, quota-paced HTTP tests, and separating infra errors from model failures.",
    relatedProjects: [
      { label: "ADK Agent Builder", slug: "adk-agent-builder" },
      { label: "Agentic Lab", slug: "agentic-lab" },
    ],
    relatedNodes: ["google-adk", "gemini", "context-mgmt", "workflow-auto"],
    x: 565,
    y: 445,
  },
  {
    id: "workflow-auto",
    label: "Workflow automation",
    category: "ai-engineering",
    usage: "Applied in repos",
    role: "Deterministic CI gates, packaging scripts, and repeatable multi-step build pipelines.",
    relatedProjects: [
      { label: "AgentX", slug: "agentx" },
      { label: "ADK Agent Builder", slug: "adk-agent-builder" },
    ],
    relatedNodes: ["github", "multi-agent", "opencode", "agent-eval"],
    x: 315,
    y: 225,
  },

  // Development Environments
  {
    id: "vscode",
    label: "VS Code",
    category: "environments",
    usage: "Active workflow",
    role: "Core editor foundation and target host for AgentX's planned extension interface.",
    relatedProjects: [{ label: "AgentX", slug: "agentx" }],
    relatedNodes: ["cursor", "antigravity", "typescript", "python"],
    x: 805,
    y: 235,
  },
  {
    id: "cursor",
    label: "Cursor",
    category: "environments",
    usage: "Active workflow",
    role: "Used in iterative AI-assisted editing and rapid prototyping experiments.",
    relatedProjects: [{ label: "AI Engineering OS", slug: "ai-engineering-os" }],
    relatedNodes: ["vscode", "antigravity", "typescript"],
    x: 745,
    y: 165,
  },

  // Infrastructure & Integrations
  {
    id: "python",
    label: "Python",
    category: "infrastructure",
    usage: "Applied in repos",
    role: "Primary backend language behind AgentX, ADK Agent Builder, and SkillBridge v2.",
    relatedProjects: [
      { label: "AgentX", slug: "agentx" },
      { label: "ADK Agent Builder", slug: "adk-agent-builder" },
      { label: "SkillBridge v2", slug: "skillbridge" },
    ],
    relatedNodes: ["google-adk", "tool-calling", "rag", "github"],
    x: 205,
    y: 270,
    primary: true,
  },
  {
    id: "typescript",
    label: "TypeScript",
    category: "infrastructure",
    usage: "Applied in repos",
    role: "Powers interactive web interfaces, typed state models, and planned desktop shells.",
    relatedProjects: [
      { label: "AgentCity", slug: "agentcity" },
      { label: "OrchestryX", slug: "orchestryx" },
    ],
    relatedNodes: ["react", "nodejs", "vercel", "vscode"],
    x: 755,
    y: 470,
  },
  {
    id: "react",
    label: "React",
    category: "infrastructure",
    usage: "Applied in repos",
    role: "Component architecture for editorial web interfaces and planned AgentCity desktop UI.",
    relatedProjects: [{ label: "AgentCity", slug: "agentcity" }],
    relatedNodes: ["typescript", "vercel", "nodejs"],
    x: 865,
    y: 420,
  },
  {
    id: "nodejs",
    label: "Node.js",
    category: "infrastructure",
    usage: "Active workflow",
    role: "Runtime foundation for web tooling, Next.js builds, and MCP ecosystem experiments.",
    relatedProjects: [{ label: "AgentCity", slug: "agentcity" }],
    relatedNodes: ["typescript", "react", "vercel", "github"],
    x: 860,
    y: 315,
  },
  {
    id: "github",
    label: "GitHub",
    category: "infrastructure",
    usage: "Applied in repos",
    role: "Source control, Actions CI gates, scheduled Gemini CLI automation, and public project history.",
    relatedProjects: [
      { label: "AgentX", slug: "agentx" },
      { label: "ADK Agent Builder", slug: "adk-agent-builder" },
      { label: "SkillBridge v2", slug: "skillbridge" },
    ],
    relatedNodes: ["workflow-auto", "vercel", "python", "nodejs"],
    x: 225,
    y: 160,
  },
  {
    id: "vercel",
    label: "Vercel",
    category: "infrastructure",
    usage: "Applied in repos",
    role: "Production hosting and preview deployment platform for web applications and this presence.",
    relatedProjects: [{ label: "ADITYA — ORCHESTRATES" }],
    relatedNodes: ["react", "typescript", "github", "antigravity"],
    x: 685,
    y: 530,
  },
  {
    id: "supabase",
    label: "Supabase",
    category: "infrastructure",
    usage: "Exploring",
    role: "Evaluated for relational persistence, auth boundaries, and vector search experiments.",
    relatedProjects: [{ label: "PDF Parser", slug: "pdf-parser" }],
    relatedNodes: ["rag", "typescript", "vercel"],
    x: 365,
    y: 525,
  },

  // Exploration & Experimentation
  {
    id: "local-llms",
    label: "Local LLMs",
    category: "exploration",
    usage: "Exploring",
    role: "Testing offline-first inference workflows to reduce external API dependency and preserve privacy.",
    relatedProjects: [{ label: "Agentic Lab", slug: "agentic-lab" }],
    relatedNodes: ["lm-studio", "anythingllm", "open-frameworks"],
    x: 135,
    y: 365,
  },
  {
    id: "lm-studio",
    label: "LM Studio",
    category: "exploration",
    usage: "Exploring",
    role: "Local model runtime sandbox for evaluating quantized open-weight models on developer hardware.",
    relatedProjects: [{ label: "Agentic Lab", slug: "agentic-lab" }],
    relatedNodes: ["local-llms", "anythingllm"],
    x: 115,
    y: 460,
  },
  {
    id: "anythingllm",
    label: "AnythingLLM",
    category: "exploration",
    usage: "Exploring",
    role: "Experimenting with local document workspaces and retrieval flows over private notes.",
    relatedProjects: [{ label: "PDF Parser", slug: "pdf-parser" }],
    relatedNodes: ["local-llms", "lm-studio", "rag"],
    x: 205,
    y: 520,
  },
  {
    id: "open-frameworks",
    label: "Open-source agent frameworks",
    category: "exploration",
    usage: "Exploring",
    role: "Studying scheduling, skill marketplaces, and self-improving harness architectures across the ecosystem.",
    relatedProjects: [
      { label: "SkillBridge v2", slug: "skillbridge" },
      { label: "AI Engineering OS", slug: "ai-engineering-os" },
    ],
    relatedNodes: ["local-llms", "ai-apis", "mcp", "multi-agent"],
    x: 495,
    y: 550,
  },
  {
    id: "ai-apis",
    label: "AI development APIs",
    category: "exploration",
    usage: "Active workflow",
    role: "Evaluating model capabilities, structured outputs, rate limits, and cost-aware routing.",
    relatedProjects: [
      { label: "AgentX", slug: "agentx" },
      { label: "Automotive Concept", slug: "automotive-intelligence" },
    ],
    relatedNodes: ["open-frameworks", "gemini", "rag"],
    x: 140,
    y: 230,
  },
];

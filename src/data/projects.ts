export type ProjectStatus =
  | "Implemented"
  | "Prototype"
  | "Designed"
  | "Research"
  | "Concept";

export interface ProjectLayer {
  title: string;
  detail: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  category: string;
  status: ProjectStatus;
  statusNote: string;
  image: string;
  imageAlt: string;
  summary: string;
  overview: string;
  repoUrl?: string;
  repoLabel?: string;
  verifiedDate?: string;
  primaryLanguage?: string;
  disclaimer?: string;
  coreIdeas: string[];
  confirmed?: string[];
  planned?: string[];
  architecture: ProjectLayer[];
  technologies: string[];
  alignment: "left" | "right";
}

export interface ArchiveProject {
  name: string;
  focus: string;
  status: "Concept";
  note: string;
}

export const STATUS_FILTER_GROUPS = [
  { key: "all", label: "All Work" },
  { key: "implemented", label: "Implemented" },
  { key: "prototype", label: "Prototype" },
  { key: "designed", label: "Designed" },
  { key: "concept", label: "Research & Concept" },
] as const;

export type StatusFilterKey = (typeof STATUS_FILTER_GROUPS)[number]["key"];

export const PROJECTS: Project[] = [
  {
    slug: "agentx",
    index: "01",
    title: "AgentX",
    category: "AI-Native Development Environment",
    status: "Prototype",
    statusNote: "Verified v0.1.0 Python orchestration core on GitHub; IDE UI planned.",
    image: "/images/agentx.jpg",
    imageAlt: "Anodized titanium and smoked frosted-glass architectural monolith representing AgentX",
    summary:
      "A modular multi-agent software engineering platform uniting a typed task DAG orchestrator, Google ADK adapter, BYOK model gateway, and strict workspace confinement.",
    overview:
      "AgentX began as a broader vision for an AI-native IDE combining multi-agent workflows, voice interaction, codebase awareness, and deep retrieval. Rather than mocking the entire interface upfront, the repository focuses first on building a tested, verifiable Python orchestration core (v0.1.0) with strict file-ownership conflict checks, budget enforcement, and security guardrails.",
    repoUrl: "https://github.com/Adityabhardwaj1234/AgentX",
    repoLabel: "Adityabhardwaj1234/AgentX",
    verifiedDate: "Oct 2026",
    primaryLanguage: "Python",
    coreIdeas: [
      "Typed task DAG with parallel file-ownership conflict detection",
      "BYOK model gateway with per-project budget caps and no silent paid fallback",
      "Dedicated Google ADK runtime adapter with contract fallback",
      "Secret redaction and workspace path confinement guardrails",
      "Versioned project memory rejecting untrusted input",
      "Long-term vision: voice-controlled IDE shell and codebase-aware RAG",
    ],
    confirmed: [
      "agentx.core: typed task DAG, bounded retries, cost budgets, idempotent streaming events",
      "agentx.adapters.adk_adapter: automatic native google-adk detection with contract fallback",
      "agentx.gateway: credential masking and explicit opt-in guard for paid providers",
      "agentx.security: pattern-based secret redaction (API keys, tokens) and path confinement",
      "agentx.memory: versioned project memory with provenance tracking",
      "GitHub Actions CI gate and scheduled Gemini CLI workflow",
    ],
    planned: [
      "VS Code extension UI (studio-vscode) communicating over JSON-RPC",
      "Containerized OS-level sandboxing for untrusted repository scripts",
      "Voice-controlled developer command loop and multi-index codebase RAG",
    ],
    architecture: [
      {
        title: "Orchestration Core",
        detail: "Directed task graph preventing concurrent agents from colliding on identical file paths.",
      },
      {
        title: "Model Gateway",
        detail: "Bring-your-own-key router masking credentials and enforcing hard per-project USD limits.",
      },
      {
        title: "Runtime Adapter",
        detail: "Thin boundary decoupling the orchestrator from Google ADK so tests run offline cleanly.",
      },
      {
        title: "Safety & Memory",
        detail: "Confined filesystem paths, redacted logs, and provenance-checked project state.",
      },
    ],
    technologies: ["Google ADK", "Gemini", "Python", "Multi-agent orchestration", "Context management", "GitHub"],
    alignment: "left",
  },
  {
    slug: "adk-agent-builder",
    index: "02",
    title: "ADK Agent Builder",
    category: "Agent Development Infrastructure",
    status: "Implemented",
    statusNote: "Verified v2.1.0 dual-layer suite with 18 CLI commands & reference app.",
    image: "/images/adk-agent-builder.jpg",
    imageAlt: "Precision anodized aluminum nodes linked by brushed steel rods in a directed workflow lattice",
    summary:
      "A dual-layer Google ADK 2.x engineering suite pairing progressive-disclosure coding-agent skills with an 18-command Python CLI, quota-paced evaluation, and deployment checks.",
    overview:
      "Building reliable multi-agent systems repeatedly runs into the same friction: messy scaffolds, silent quota burn, unverified tool schemas, and unsafe .env staging. ADK Agent Builder packages the complete lifecycle into two coordinated layers — a reusable SKILL.md instruction package for coding agents and an installable Python toolkit covering requirements, architecture planning, static AST/security validation, offline evaluation, and paced live testing.",
    repoUrl: "https://github.com/Adityabhardwaj1234/Adk-Agent-Builder-Skill",
    repoLabel: "Adityabhardwaj1234/Adk-Agent-Builder-Skill",
    verifiedDate: "Oct 2026",
    primaryLanguage: "Python",
    coreIdeas: [
      "Dual-layer architecture: coding-agent skill archive + Python engineering CLI",
      "11 verified architecture templates including ADK 2.0 graph workflows",
      "20-messages/day free-tier quota budget manager with paced slicing",
      "Standalone dark-mode HTML evaluation dashboard with zero CDN dependencies",
      "Preflight .env secret staging audit prior to Cloud Run or container deploy",
    ],
    confirmed: [
      "18-command CLI (doctor, audit, init, requirements, plan, build, validate, test, eval, quota, dashboard, deploy, etc.)",
      "6 zero-dependency standalone scripts for scaffolding, HTTP testing, reporting, packaging, and deployment",
      "Apex-HyperStore-Agent multi-agent reference app with 99 offline checks and 23 runner-logic checks",
      "38 standalone script and skill-packaging offline tests",
      "11 project templates including graph_workflow (Workflow + Event routing + JoinNode)",
    ],
    architecture: [
      {
        title: "Layer A · Agent Skill",
        detail: "Progressive-disclosure SKILL.md, verified ADK v2.12 references, and installable .skill archive.",
      },
      {
        title: "Layer B · Engineering CLI",
        detail: "17-stage lifecycle toolkit from natural-language specs to AST security checks and bounded self-repair.",
      },
      {
        title: "Quota & Eval Engine",
        detail: "Tracks daily free-tier API budgets, paces RPM limits, and classifies 429/503 infra errors separately from model defects.",
      },
      {
        title: "Reference App",
        detail: "Apex-HyperStore-Agent coordinator plus orders, support, and service sub-agents backed by parameterized SQLite.",
      },
    ],
    technologies: ["Google ADK", "Gemini", "Python", "Agent architectures", "Agent evaluation", "Workflow automation"],
    alignment: "right",
  },
  {
    slug: "skillbridge",
    index: "03",
    title: "SkillBridge v2",
    category: "Runtime MCP Broker & Skill Governance",
    status: "Implemented",
    statusNote: "Verified Python v2 repository with multi-tier verification & MCP broker.",
    image: "/images/skillbridge.jpg",
    imageAlt: "Interlocking dark titanium vault plates joined by a central smoked-glass optical bridge",
    summary:
      "A lazy MCP broker and security-gated skill manager that lets coding agents discover, verify, stage, and load skills on demand without flooding their tool context.",
    overview:
      "Modern coding agents degrade when burdened with hundreds of permanently loaded tools. SkillBridge v2 solves this with dynamic runtime orchestration: whole-directory skill bundles pass through a mandatory 13-state Tier 0–3 verification pipeline, a fail-closed trust policy matrix, and active RSS memory governance before becoming callable over one stable stdio JSON-RPC surface.",
    repoUrl: "https://github.com/Adityabhardwaj1234/Skills-Bridge",
    repoLabel: "Adityabhardwaj1234/Skills-Bridge",
    verifiedDate: "Dec 2026",
    primaryLanguage: "Python",
    coreIdeas: [
      "Lazy MCP broker exposing 19 first-class tools without context bloat",
      "Mandatory Tier 0–3 verification pipeline (provenance, static scan, semantic, behavioral)",
      "Deterministic trust × verdict policy engine failing closed on dangerous bundles",
      "Bounded parallel batch loading with isolated per-skill error reporting",
      "Atomic, reversible native installers for OpenCode and Claude Code",
    ],
    confirmed: [
      "Whole-directory bundle import across nested scripts, references, templates, workflows, and tests",
      "Runtime memory governance tracking process-tree RSS toward a 210 MiB watermark and 25-skill active cap",
      "Multi-registry discovery across local directories, Hermes index, skills.sh, GitHub, and Official MCP Registry",
      "Self-contained HTML product console generated directly from live runtime state",
      "Configurable payload limits (4 MB/file, 32 MB loaded bundle, 8 parallel workers default)",
    ],
    architecture: [
      {
        title: "Discovery & Staging",
        detail: "Aggregates remote and local skill catalogs into isolated staging before any code enters agent memory.",
      },
      {
        title: "Tier 0–3 Gate",
        detail: "Sequential provenance, static security scanning, semantic review, and behavioral evaluation.",
      },
      {
        title: "Memory Governor",
        detail: "Evicts inactive unpinned skills under pressure to keep agent runtime footprints predictable.",
      },
      {
        title: "Lazy MCP Surface",
        detail: "Single stdio JSON-RPC broker serving search, preview, load, invoke, and script execution.",
      },
    ],
    technologies: ["MCP", "Python", "OpenCode", "Claude Code", "Tool calling", "Context management"],
    alignment: "left",
  },
  {
    slug: "agentcity",
    index: "04",
    title: "AgentCity",
    category: "Desktop Agent Command Environment",
    status: "Designed",
    statusNote: "Verified M0 architecture foundation on GitHub; desktop UI not built yet.",
    image: "/images/agentcity.jpg",
    imageAlt: "Elevated isometric brutalist obsidian tower atrium with steel walkways around a recessed central ring",
    summary:
      "Architecture blueprint for a local-first desktop command center uniting Google ADK agent teams, SkillBridge MCP brokers, supervised computer use, and voice handoffs.",
    overview:
      "AgentCity starts from one strict design rule: every agent, mission, tool call, approval, cost, and artifact shown on screen must correspond to a persisted runtime event — never decorative animation. The repository intentionally stands at M0: documentation, architecture diagrams, security boundaries, and tool pins are complete, while the Electron + FastAPI application itself remains planned.",
    repoUrl: "https://github.com/Adityabhardwaj1234/Agent-City",
    repoLabel: "Adityabhardwaj1234/Agent-City",
    verifiedDate: "Oct 2026",
    primaryLanguage: "Architecture / Docs",
    coreIdeas: [
      "Event-backed command map — zero fictional UI states",
      "Integrates proven tools rather than reimplementing them",
      "Offline-first default with explicit provider opt-in",
      "Supervised desktop interaction and voice adapter boundaries",
    ],
    confirmed: [
      "M0 architecture pack, security rules, and system overview diagrams",
      "Typed IPC + FastAPI sidecar + SQLite WAL durable state blueprint",
      "Tool integration boundaries defined for Google ADK 2.12 and SkillBridge",
      "Documentation validation script (scripts/check-docs.py)",
    ],
    planned: [
      "Electron + React + TypeScript desktop shell",
      "FastAPI mission runtime sidecar and artifact store",
      "Desktop supervision and voice command adapters",
    ],
    architecture: [
      {
        title: "Desktop Shell",
        detail: "Electron + React + TypeScript UI communicating over typed IPC with no direct shell access.",
      },
      {
        title: "Mission Engine",
        detail: "Local Python + FastAPI sidecar coordinating deterministic workflows and durable SQLite WAL logs.",
      },
      {
        title: "Skill & ADK Bridges",
        detail: "Delegates agent reasoning to Google ADK and runtime tool discovery to SkillBridge MCP.",
      },
    ],
    technologies: ["Google ADK", "MCP", "React", "TypeScript", "Python", "Multi-agent orchestration"],
    alignment: "right",
  },
  {
    slug: "orchestryx",
    index: "05",
    title: "OrchestryX",
    category: "Multi-Agent Session Orchestration",
    status: "Concept",
    statusNote: "Active design exploration. No public repository published yet.",
    image: "/images/orchestryx.jpg",
    imageAlt: "Five parallel machined dark titanium rings and smoked-glass discs aligned on a diagonal steel axis",
    summary:
      "A control plane concept for running multiple AI coding-agent sessions in parallel with clear ownership boundaries, workflow visibility, and conflict-free coordination.",
    overview:
      "As developers shift from prompting a single assistant to supervising multiple coding agents across branches and tasks, session sprawl becomes the bottleneck. OrchestryX explores how an orchestration layer can keep parallel sessions legible — isolating working state, surfacing pending approvals, and synchronizing handoffs without forcing engineers to babysit scattered terminals.",
    coreIdeas: [
      "Unified session lifecycle across parallel coding-agent runs",
      "Explicit task ownership and merge conflict visibility before work collides",
      "Human-in-the-loop approval checkpoints for destructive actions",
      "Lightweight event timelines focused on decisions rather than log noise",
    ],
    architecture: [
      {
        title: "Session Multiplexer",
        detail: "Concept for managing concurrent agent processes with clear status transitions.",
      },
      {
        title: "Coordination Plane",
        detail: "Maps declared file edits, blockers, and cross-session dependencies.",
      },
      {
        title: "Operator Surface",
        detail: "Minimal overview designed for rapid inspection, steering, and diff review.",
      },
    ],
    technologies: ["Multi-agent orchestration", "OpenCode", "Claude Code", "Workflow automation", "TypeScript"],
    alignment: "left",
  },
  {
    slug: "ai-engineering-os",
    index: "06",
    title: "AI Engineering OS",
    category: "AI Engineering Infrastructure",
    status: "Concept",
    statusNote: "Long-horizon architectural vision unifying tools, context, and workflows.",
    image: "/images/ai-engineering-os.jpg",
    imageAlt: "Floating matrix of matte-black obsidian cubes connected by aluminum struts and dark glass bridges",
    summary:
      "A unifying vision for organizing agent workflows, tools, persistent context, evaluations, and software projects inside one coherent AI engineering substrate.",
    overview:
      "Most AI tooling today arrives as disconnected point solutions: separate prompt libraries, isolated chat histories, ad-hoc MCP configs, and unlinked eval scripts. AI Engineering OS is a conceptual blueprint investigating how shared context primitives, composable workflows, and portable agent skills can operate as one durable engineering environment.",
    coreIdeas: [
      "Shared project memory and artifact lineage across agents and sessions",
      "Consistent policy and tool governance layer regardless of model provider",
      "Composable workflows replacing brittle one-off automation scripts",
      "Separation between model reasoning, runtime state, and verification gates",
    ],
    architecture: [
      {
        title: "Context Substrate",
        detail: "Structured repository knowledge, specs, and provenance available across tools.",
      },
      {
        title: "Execution Fabric",
        detail: "Provider-agnostic orchestration routing tasks to appropriate models and runtimes.",
      },
      {
        title: "Verification Layer",
        detail: "Deterministic tests, static checks, and evaluation harnesses gating outputs.",
      },
    ],
    technologies: ["Agent architectures", "Context management", "MCP", "Agent evaluation", "Workflow automation"],
    alignment: "right",
  },
  {
    slug: "agentic-lab",
    index: "07",
    title: "Agentic Lab",
    category: "Experimentation & Execution Visualization",
    status: "Concept",
    statusNote: "Concept environment for inspecting hierarchical agent execution.",
    image: "/images/agentic-lab.jpg",
    imageAlt: "Nested hierarchy of smoked-glass prisms and graphite calibration rings lit by a single vertical white beam",
    summary:
      "An experimental sandbox concept for testing flexible model routing, hierarchical agent trees, parallel fan-out workflows, and real-time trace inspection.",
    overview:
      "Understanding why a multi-agent workflow succeeded or drifted requires looking inside its intermediate steps. Agentic Lab frames an interactive experimentation bench where researchers and builders can swap models, reshape delegation hierarchies, inspect context payloads, and trace every branch of execution side by side.",
    coreIdeas: [
      "Swappable model configurations per role in an agent hierarchy",
      "Side-by-side comparison of sequential vs. parallel execution paths",
      "Context budget inspection across delegation handoffs",
      "Transparent execution traces prioritizing root-cause debugging",
    ],
    architecture: [
      {
        title: "Topology Composer",
        detail: "Defines supervisor, specialist, and verifier roles with explicit contracts.",
      },
      {
        title: "Trace Observer",
        detail: "Records structured tool calls, routing decisions, and retry loops.",
      },
      {
        title: "Replay Bench",
        detail: "Enables re-running failed nodes with modified context or alternate models.",
      },
    ],
    technologies: ["Gemini", "Claude", "Local LLMs", "Agent architectures", "Agent evaluation"],
    alignment: "left",
  },
  {
    slug: "pdf-parser",
    index: "08",
    title: "PDF Parser",
    category: "Document Intelligence & RAG",
    status: "Research",
    statusNote: "Exploratory pipeline study across extraction, chunking, and retrieval.",
    image: "/images/pdf-parser.jpg",
    imageAlt: "Seven suspended frosted dark obsidian glass slabs pierced by a single platinum indexing beam",
    summary:
      "An exploratory document-intelligence pipeline examining how layout-aware PDF extraction, semantic chunking, embeddings, and vector retrieval preserve source fidelity.",
    overview:
      "Retrieval quality fails quietly long before a prompt reaches an LLM — usually during naive text extraction that collapses tables, headings, and page boundaries. This research track investigates multi-stage parsing pipelines aimed at preserving structural hierarchy, traceable citations, and predictable chunk boundaries for downstream RAG workflows.",
    coreIdeas: [
      "Layout-preserving extraction over flat text dumps",
      "Boundary-aware chunking tuned to headings and semantic transitions",
      "Embedding indexing paired with metadata filtering",
      "Citation-preserving retrieval for verifiable answers",
    ],
    architecture: [
      {
        title: "Structural Ingestion",
        detail: "Separates prose, tables, headings, and page coordinates into clean intermediate objects.",
      },
      {
        title: "Chunk & Embed",
        detail: "Evaluates sliding-window versus section-aware chunking before vector indexing.",
      },
      {
        title: "Retrieval Layer",
        detail: "Combines semantic similarity with metadata filters and source references.",
      },
    ],
    technologies: ["RAG systems", "Python", "Context management", "Supabase", "AI development APIs"],
    alignment: "right",
  },
  {
    slug: "automotive-intelligence",
    index: "09",
    title: "Automotive Acceleration Intelligence",
    category: "AI & Automotive Control Systems",
    status: "Concept",
    statusNote: "Early conceptual study — not a certified or deployed automotive product.",
    image: "/images/automotive-intelligence.jpg",
    imageAlt: "Matte obsidian aerodynamic speedform sculpture with laminar silver airflow ribbons in a dark studio",
    summary:
      "An experimental systems concept exploring context-aware acceleration modulation combining vehicle speed, road conditions, traffic dynamics, and environmental signals.",
    overview:
      "Outside software engineering environments, intelligent control systems offer a compelling lens on autonomy under real-world constraints. This concept explores how multi-signal contextual inputs — grade, speed, surface state, and surrounding traffic — could inform smooth, predictable throttle response policies inside a bounded safety envelope.",
    disclaimer:
      "Presented strictly as an exploratory systems concept for educational study. This is not a certified, road-tested, or production automotive safety product.",
    coreIdeas: [
      "Multi-signal context fusion across speed, road conditions, and traffic flow",
      "Smooth response curves prioritizing predictability over abrupt intervention",
      "Explicit safety envelopes and deterministic override precedence",
      "Exploration of AI-assisted simulation before any physical modeling",
    ],
    architecture: [
      {
        title: "Signal Context Layer",
        detail: "Conceptual representation of vehicle kinematics and surrounding road state.",
      },
      {
        title: "Policy Envelope",
        detail: "Deterministic bounds governing permissible acceleration adjustments.",
      },
      {
        title: "Driver Override",
        detail: "Unconditional manual priority principle embedded at the core of the concept.",
      },
    ],
    technologies: ["Python", "Agent architectures", "Workflow automation", "AI development APIs"],
    alignment: "left",
  },
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    name: "SignalDock",
    focus: "Exploration slot · System concept pending public specification",
    status: "Concept",
    note: "No public repository yet",
  },
  {
    name: "RepoSentry",
    focus: "Exploration slot · Repository monitoring idea pending docs",
    status: "Concept",
    note: "No public repository yet",
  },
  {
    name: "DataLens Studio",
    focus: "Exploration slot · Data workspace concept pending specification",
    status: "Concept",
    note: "No public repository yet",
  },
  {
    name: "QueuePilot",
    focus: "Exploration slot · Task queueing concept pending docs",
    status: "Concept",
    note: "No public repository yet",
  },
  {
    name: "ScopeCraft",
    focus: "Exploration slot · Specification workflow idea pending docs",
    status: "Concept",
    note: "No public repository yet",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function matchesStatusFilter(
  status: ProjectStatus,
  filter: StatusFilterKey
): boolean {
  if (filter === "all") return true;
  if (filter === "implemented") return status === "Implemented";
  if (filter === "prototype") return status === "Prototype";
  if (filter === "designed") return status === "Designed";
  return status === "Research" || status === "Concept";
}

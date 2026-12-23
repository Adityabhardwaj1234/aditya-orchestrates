export interface Principle {
  index: string;
  title: string;
  contrast: string;
  summary: string;
  diagram: "autonomy" | "orchestration" | "context" | "evaluation" | "observability" | "infrastructure";
}

export const PHILOSOPHY_PRINCIPLES: Principle[] = [
  {
    index: "01",
    title: "Autonomous execution",
    contrast: "over isolated responses",
    summary:
      "A chat reply is a suggestion. A useful system reads context, forms a bounded plan, executes verified steps, and stops cleanly when human judgment is needed.",
    diagram: "autonomy",
  },
  {
    index: "02",
    title: "Orchestration",
    contrast: "over disconnected agents",
    summary:
      "Adding more agents without ownership boundaries multiplies noise. Clear task graphs, conflict checks, and handoff contracts turn parallel execution into real leverage.",
    diagram: "orchestration",
  },
  {
    index: "03",
    title: "Context engineering",
    contrast: "over indiscriminate prompting",
    summary:
      "Pasting everything degrades signal. Progressive disclosure, runtime memory caps, and structured provenance keep the right facts in view at the exact moment required.",
    diagram: "context",
  },
  {
    index: "04",
    title: "Evaluation",
    contrast: "over blind trust",
    summary:
      "Confidence in tone is never proof of correctness. Offline checks, static security scans, and quota-paced tests distinguish real capability from lucky generations.",
    diagram: "evaluation",
  },
  {
    index: "05",
    title: "Observable workflows",
    contrast: "over black-box execution",
    summary:
      "Every state change, tool invocation, retry, and approval should trace back to a real persisted event — never decorative dashboards hiding what actually happened.",
    diagram: "observability",
  },
  {
    index: "06",
    title: "Reusable infrastructure",
    contrast: "over one-off demonstrations",
    summary:
      "A working demo fades quickly; composable CLI suites, skill brokers, and validated templates compound across every project built afterward.",
    diagram: "infrastructure",
  },
];

export interface WorkflowStage {
  index: string;
  name: string;
  summary: string;
  artifact: string;
}

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    index: "01",
    name: "Research",
    summary: "Inspect primary docs, live repositories, and constraints before assuming how a tool behaves.",
    artifact: "Verified evidence notes",
  },
  {
    index: "02",
    name: "Architecture",
    summary: "Define module boundaries, security seams, failure modes, and data ownership upfront.",
    artifact: "System diagrams & contracts",
  },
  {
    index: "03",
    name: "Planning",
    summary: "Break ambitious ideas into ordered, verifiable milestones with explicit scope honesty.",
    artifact: "PRD & acceptance criteria",
  },
  {
    index: "04",
    name: "Agent delegation",
    summary: "Assign focused coding tasks to specialized runtimes without overlapping file ownership.",
    artifact: "Scoped task briefs",
  },
  {
    index: "05",
    name: "Implementation",
    summary: "Build clean, modular primitives first so higher-level interfaces sit on durable foundations.",
    artifact: "Working typed codebase",
  },
  {
    index: "06",
    name: "Testing",
    summary: "Exercise offline suites, static AST checks, builds, and real browser interaction paths.",
    artifact: "Test & build reports",
  },
  {
    index: "07",
    name: "Evaluation",
    summary: "Audit outputs against requirements, isolating infrastructure failures from logic defects.",
    artifact: "Pass/fail defect ledger",
  },
  {
    index: "08",
    name: "Iteration",
    summary: "Refine bottlenecks, document remaining limitations transparently, and ship verifiable increments.",
    artifact: "Hardened release",
  },
];

export interface JourneyMilestone {
  period: string;
  title: string;
  type: "Verified Repository" | "Ongoing Practice";
  summary: string;
  evidence?: string;
  href?: string;
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    period: "Dec 2026",
    title: "SkillBridge v2 — Runtime Governance",
    type: "Verified Repository",
    summary:
      "Refined lazy MCP brokering, whole-directory bundle imports, Tier 0–3 verification gates, and RSS memory eviction for OpenCode and Claude Code.",
    evidence: "github.com/Adityabhardwaj1234/Skills-Bridge",
    href: "https://github.com/Adityabhardwaj1234/Skills-Bridge",
  },
  {
    period: "Oct 2026",
    title: "AgentX v0.1.0 — Core Orchestrator",
    type: "Verified Repository",
    summary:
      "Built the modular Python orchestration core: typed task DAG, parallel file-ownership checks, BYOK gateway, secret redaction, and ADK adapter.",
    evidence: "github.com/Adityabhardwaj1234/AgentX",
    href: "https://github.com/Adityabhardwaj1234/AgentX",
  },
  {
    period: "Oct 2026",
    title: "AgentCity — M0 Architecture Foundation",
    type: "Verified Repository",
    summary:
      "Authored the local-first desktop architecture pack defining strict event-backed UI rules, IPC boundaries, and FastAPI/SQLite runtime contracts.",
    evidence: "github.com/Adityabhardwaj1234/Agent-City",
    href: "https://github.com/Adityabhardwaj1234/Agent-City",
  },
  {
    period: "Oct 2026",
    title: "ADK Agent Builder v2.1.0",
    type: "Verified Repository",
    summary:
      "Released dual-layer Google ADK 2.x coding-agent skill and 18-command Python engineering toolkit with quota pacing and Apex-HyperStore-Agent reference app.",
    evidence: "github.com/Adityabhardwaj1234/Adk-Agent-Builder-Skill",
    href: "https://github.com/Adityabhardwaj1234/Adk-Agent-Builder-Skill",
  },
  {
    period: "Ongoing",
    title: "Independent Systems Exploration",
    type: "Ongoing Practice",
    summary:
      "Continuous hands-on learning across OpenCode, Claude Code, Google ADK, Gemini, Antigravity, Cursor, MCP integrations, multi-agent systems, and RAG pipelines.",
  },
];

export const EXPLORING_TOPICS = [
  {
    index: "01",
    title: "Autonomous multi-agent systems",
    detail: "Coordinating specialized roles with deterministic handoffs and bounded retry budgets.",
  },
  {
    index: "02",
    title: "Agentic software engineering",
    detail: "Designing repositories, specs, and CI loops that agents can navigate reliably.",
  },
  {
    index: "03",
    title: "AI-native IDEs",
    detail: "Rethinking editors around task graphs, context budgets, and observable agent runs.",
  },
  {
    index: "04",
    title: "Distributed agent execution",
    detail: "Isolating concurrent worktrees and coordinating state without colliding writes.",
  },
  {
    index: "05",
    title: "MCP ecosystems",
    detail: "Lazy tool brokering, provenance gating, and interoperable skill registries.",
  },
  {
    index: "06",
    title: "AI systems architecture",
    detail: "Separating reasoning models from durable state, policy enforcement, and tests.",
  },
  {
    index: "07",
    title: "Context engineering",
    detail: "Structuring memory, retrieval, and progressive disclosure to preserve signal.",
  },
  {
    index: "08",
    title: "Reliable autonomous execution",
    detail: "Turning fragile prompt chains into measurable, auditable engineering pipelines.",
  },
];

export const ABOUT_PILLARS = [
  {
    index: "01",
    title: "Engineering Focus",
    body: "How agents plan, coordinate, invoke tools, navigate real codebases, and verify their own work before returning results.",
  },
  {
    index: "02",
    title: "Approach to Learning",
    body: "Build first, inspect failures closely, strip away hype, and document honestly what actually works versus what remains conceptual.",
  },
  {
    index: "03",
    title: "Tooling Experimentation",
    body: "Active hands-on exploration across Google ADK, Gemini, Claude Code, OpenCode, Cursor, Antigravity, MCP servers, and local LLMs.",
  },
  {
    index: "04",
    title: "Long-Term Direction",
    body: "Growing into AI systems architecture — designing calm, verifiable infrastructure where intelligent agents operate safely inside real software.",
  },
];

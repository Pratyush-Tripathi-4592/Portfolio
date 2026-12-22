export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectCaseStudyData {
  slug: string;
  code: string;
  title: string;
  tagline: string;
  category: string;
  role: string;
  duration: string;
  shortDescription: string;
  keyAchievement: string;
  stack: string[];
  metrics: ProjectMetric[];
  highlights: string[];
  overview: string;
  problemStatement: string;
  motivation: string;
  solution: string;
  architectureSummary: string;
  architectureLayers: {
    layer: string;
    detail: string;
  }[];
  technologyDecisions: {
    decision: string;
    rationale: string;
  }[];
  challenges: string[];
  results: string[];
  learnings: string[];
  screenshots?: ProjectScreenshot[];
  externalLinks: {
    label: string;
    url: string;
    note?: string;
  }[];
}

export const projects: ProjectCaseStudyData[] = [
  {
    slug: "calwise",
    code: "PRJ-01",
    title: "Calwise",
    tagline: "Indian Calorie & Nutrition Tracking App",
    category: "Product Engineering / iOS",
    role: "Founder & iOS Engineer",
    duration: "Live on App Store",
    shortDescription:
      "Indian-first calorie and nutrition tracking iOS app with AI-assisted food logging, voice input, and camera plate scanning. Ranked #2 on App Store charts within 24 hours.",
    keyAchievement: "#2 on App Store charts within 24h • 250+ downloads • 9.78K impressions",
    stack: ["Swift", "SwiftUI", "iOS", "Supabase", "PostgreSQL", "AI Food Logging"],
    metrics: [
      { value: "#2", label: "App Store Chart Rank (24h)" },
      { value: "250+", label: "Downloads in 2 Weeks" },
      { value: "9.78K", label: "App Store Impressions" },
    ],
    highlights: [
      "Built and launched a live iOS application on the Apple App Store.",
      "Indian-first nutrition database supporting katori, roti, sabzi, and regional meals.",
      "AI-assisted food logging via natural voice input and camera plate recognition.",
      "Underwent rigorous code and design reviews with engineers from Apple and Infosys.",
    ],
    overview:
      "Calwise is a native iOS nutrition and calorie tracking application tailored specifically for Indian diets. Instead of forcing users to guess gram weights for Western food databases, Calwise lets users snap a plate, speak naturally ('I had one katori dal with do roti aur sabzi'), or search regional dishes.",
    problemStatement:
      "Existing calorie trackers are built around Western packaged foods and standardized portions. Tracking home-cooked Indian meals—dal, roti, sabzi, bhindi—requires tedious manual estimation, causing high drop-off rates.",
    motivation:
      "Build a frictionless, culturally accurate nutrition tracker that feels native to iOS and makes daily logging take seconds instead of minutes.",
    solution:
      "Designed a multi-modal logging experience combining camera plate scanning, natural-language voice logging, and quick Indian food search, backed by a scalable Supabase and PostgreSQL architecture.",
    architectureSummary:
      "Native Swift/SwiftUI client communicating with Supabase Auth and PostgreSQL for user profiles, daily logs, streaks, and nutrition analytics, plus scalable APIs for voice-to-nutrition parsing.",
    architectureLayers: [
      {
        layer: "iOS Client (Swift / SwiftUI)",
        detail: "Native UI with daily macro rings, streak tracking, voice capture, camera viewfinder, and monthly wrapped summaries.",
      },
      {
        layer: "AI & Voice Parsing Layer",
        detail: "Converts natural Hindi-English ('Hinglish') voice descriptions and plate photos into structured food items and portion estimates.",
      },
      {
        layer: "Backend & Data (Supabase / PostgreSQL)",
        detail: "Relational schema for food logs, user goals, streaks, and long-term analytics with row-level security.",
      },
    ],
    technologyDecisions: [
      {
        decision: "Native Swift & SwiftUI over cross-platform",
        rationale: "Ensured fluid 60fps animations, native camera/microphone permissions, and Apple-grade UI polish.",
      },
      {
        decision: "Supabase + PostgreSQL",
        rationale: "Provided fast relational querying for nutrition logs, built-in auth, and scalable APIs for voice input and user analytics.",
      },
    ],
    challenges: [
      "Parsing mixed-language Indian food descriptions (e.g., 'one katori dal with do roti aur sabzi') into accurate calorie and macro estimates.",
      "Designing an onboarding and daily logging flow that passed strict code and design reviews from Apple and Infosys engineers.",
      "Building scalable backend APIs to support voice input and long-term user analytics.",
    ],
    results: [
      "Ranked #2 on App Store charts within 24 hours of release.",
      "Achieved 250+ downloads and 9.78K App Store impressions within two weeks.",
      "Shipped production-grade iOS software reviewed by industry engineers.",
    ],
    learnings: [
      "Shipping to the App Store requires obsessing over edge cases, empty states, and App Review guidelines.",
      "Domain-specific UX (supporting Indian portions like katori) beats generic feature bloat.",
    ],
    screenshots: [
      {
        src: "/images/projects/calwise/calwise-home.jpg",
        alt: "Calwise Home Screen showing daily calorie goal and macro breakdown",
        caption: "Your whole day at a glance — daily calorie ring & macro breakdown",
      },
      {
        src: "/images/projects/calwise/calwise-camera.jpg",
        alt: "Calwise Camera plate scanning interface",
        caption: "Snap your plate — AI-assisted visual food logging",
      },
      {
        src: "/images/projects/calwise/calwise-voice.jpg",
        alt: "Calwise Voice Log screen with Hinglish food input",
        caption: "Just say what you ate — natural voice logging",
      },
      {
        src: "/images/projects/calwise/calwise-log.jpg",
        alt: "Calwise Log breakdown for Dal, Roti, and Sabzi",
        caption: "Indian foods, portions, and quick search",
      },
      {
        src: "/images/projects/calwise/calwise-progress.jpg",
        alt: "Calwise Progress screen with streaks and weight tracking",
        caption: "See your progress add up — streaks & protein goals",
      },
      {
        src: "/images/projects/calwise/calwise-wrapped.jpg",
        alt: "Calwise Monthly Wrapped summary card",
        caption: "See how your month went — monthly nutrition wrapped",
      },
    ],
    externalLinks: [
      {
        label: "GitHub Profile",
        url: "https://github.com/Pratyush-Tripathi-4592",
        note: "Contact for App Store / demo details",
      },
    ],
  },
  {
    slug: "codesentinel-ai",
    code: "PRJ-02",
    title: "CodeSentinel AI",
    tagline: "Multi-Agent Code Review Platform",
    category: "AI & Agentic Systems",
    role: "AI Systems Architect & Full-Stack Engineer",
    duration: "Production Architecture",
    shortDescription:
      "Multi-agent code review platform orchestrating 7 specialized AI agents with a ChromaDB RAG pipeline over 2,500+ repo files. Cuts manual review effort by 60%.",
    keyAchievement: "7 specialized agents • 60% less review effort • 100+ files/PR in <40s",
    stack: ["Python", "FastAPI", "LangGraph", "CrewAI", "ChromaDB", "React", "PostgreSQL", "Docker"],
    metrics: [
      { value: "7", label: "Specialized AI Agents" },
      { value: "60%", label: "Manual Review Reduction" },
      { value: "35%", label: "Relevance Gain vs Prompt-Only" },
      { value: "<40s", label: "For 100+ Files / PR" },
    ],
    highlights: [
      "Orchestrates 7 specialized AI agents (LangGraph & CrewAI) across quality, security, performance, testing, and architecture.",
      "RAG pipeline with ChromaDB indexing 2,500+ repository files and documentation.",
      "35% improvement in recommendation relevance compared with prompt-only reviews.",
      "GitHub API integration auto-reviewing PRs and publishing AI-generated fixes.",
    ],
    overview:
      "CodeSentinel AI is an automated pull-request review platform that replaces shallow, context-blind LLM prompts with a coordinated multi-agent system grounded in the repository's actual codebase and documentation.",
    problemStatement:
      "Standard LLM code reviews lack repository-wide context, miss cross-file architectural impacts, hallucinate conventions, and overwhelm developers with noisy, generic suggestions.",
    motivation:
      "Engineer a deterministic, context-aware multi-agent pipeline that reviews pull requests with the depth of a senior engineering team in under 40 seconds.",
    solution:
      "Built a LangGraph + CrewAI orchestration layer where 7 specialized agents query a ChromaDB vector store of 2,500+ indexed repo files/docs, then synthesize actionable comments and fixes back to GitHub PRs via FastAPI.",
    architectureSummary:
      "GitHub Webhook -> FastAPI Gateway -> ChromaDB RAG Retrieval (2,500+ files) -> LangGraph / CrewAI 7-Agent Orchestrator -> PostgreSQL Audit & React Dashboard -> GitHub PR Comment & Fix Publisher.",
    architectureLayers: [
      {
        layer: "Ingestion & GitHub API",
        detail: "Receives PR diffs via GitHub API, chunks changed files, and dispatches parallel review jobs.",
      },
      {
        layer: "RAG Pipeline (ChromaDB)",
        detail: "Indexes 2,500+ repository files and docs into embeddings for high-relevance context retrieval (+35% relevance).",
      },
      {
        layer: "7-Agent Orchestrator (LangGraph + CrewAI)",
        detail: "Dedicated agents for Code Quality, Security, Performance, Testing, Architecture, Context Synthesis, and Fix Generation.",
      },
      {
        layer: "Delivery & Persistence",
        detail: "FastAPI + Dockerized workers publish inline PR reviews and fixes while persisting metrics in PostgreSQL.",
      },
    ],
    technologyDecisions: [
      {
        decision: "LangGraph + CrewAI over single-prompt chains",
        rationale: "Allows stateful, role-based specialization and parallel execution across 100+ files in under 40 seconds.",
      },
      {
        decision: "ChromaDB for repository RAG",
        rationale: "Grounds agent recommendations in existing project patterns, improving relevance by 35% over prompt-only baselines.",
      },
    ],
    challenges: [
      "Keeping end-to-end latency under 40 seconds for large PRs touching 100+ files.",
      "Preventing duplicate or conflicting comments across 7 autonomous agents.",
      "Chunking and indexing 2,500+ repository files without losing symbol-level context.",
    ],
    results: [
      "Reduced manual code review effort by 60%.",
      "Improved recommendation relevance by 35% compared to prompt-only reviews.",
      "Processed 100+ files per PR in under 40 seconds.",
    ],
    learnings: [
      "Agent specialization + retrieval grounding matters far more than prompt length.",
      "Structured output schemas are essential when publishing automated fixes to GitHub PRs.",
    ],
    externalLinks: [
      {
        label: "GitHub Profile",
        url: "https://github.com/Pratyush-Tripathi-4592",
      },
    ],
  },
  {
    slug: "truepass",
    code: "PRJ-03",
    title: "TruePass",
    tagline: "Decentralized Ticketing Platform",
    category: "Web3 / Full-Stack",
    role: "Blockchain & Full-Stack Developer",
    duration: "TechXcelerate Hackathon Winner",
    shortDescription:
      "Decentralized event ticketing platform using Ethereum smart contracts for tamper-resistant ownership and trustless validation. 1st Place in Web3 at BITS Hyderabad.",
    keyAchievement: "1st Place Web3 Domain • TechXcelerate BITS Hyderabad (200+ teams)",
    stack: ["React", "Solidity", "Ethereum", "MongoDB"],
    metrics: [
      { value: "1st", label: "Web3 Domain (BITS Hyderabad)" },
      { value: "200+", label: "Competing Teams" },
      { value: "100%", label: "On-Chain Ownership Proof" },
    ],
    highlights: [
      "Secured 1st place in the Web3 domain at TechXcelerate Hackathon, BITS Hyderabad.",
      "Competed against 200+ teams.",
      "Architected Ethereum smart contracts for tamper-resistant ticket ownership.",
      "Designed a trustless ticket validation mechanism eliminating counterfeit tickets.",
    ],
    overview:
      "TruePass is a decentralized ticketing platform that eliminates ticket fraud, scalping opacity, and counterfeit QR codes by anchoring ticket ownership on Ethereum smart contracts.",
    problemStatement:
      "Traditional ticketing platforms rely on centralized databases and static QR codes that can be screenshotted, duplicated, or forged.",
    motivation:
      "Build a verifiable, trustless ticketing flow where organizers and attendees can validate ownership cryptographically without relying on a central intermediary.",
    solution:
      "Implemented Solidity smart contracts on Ethereum for minting and transferring tamper-resistant tickets, paired with a responsive React frontend and MongoDB for off-chain event metadata.",
    architectureSummary:
      "React Frontend <-> Ethereum Smart Contracts (Solidity) for ownership & trustless validation + MongoDB for scalable user and event metadata.",
    architectureLayers: [
      {
        layer: "Frontend (React)",
        detail: "Responsive event discovery, wallet connection, and ticket validation interface.",
      },
      {
        layer: "Smart Contracts (Solidity / Ethereum)",
        detail: "Manages ticket minting, tamper-proof ownership records, and cryptographic verification.",
      },
      {
        layer: "Off-Chain Store (MongoDB)",
        detail: "Stores event details, schedules, and user metadata for fast UI queries.",
      },
    ],
    technologyDecisions: [
      {
        decision: "Hybrid On-Chain (Ethereum) + Off-Chain (MongoDB)",
        rationale: "Keeps gas costs low by storing only ownership proofs on-chain while serving rich event data from MongoDB.",
      },
    ],
    challenges: [
      "Designing a trustless validation flow that works smoothly at event check-in.",
      "Balancing on-chain security with fast, responsive UX under hackathon time constraints.",
    ],
    results: [
      "Won 1st Place in the Web3 domain at TechXcelerate Hackathon, BITS Hyderabad, out of 200+ teams.",
    ],
    learnings: [
      "Hybrid architectures (on-chain truth + off-chain speed) are key to usable Web3 products.",
    ],
    externalLinks: [
      {
        label: "GitHub Profile",
        url: "https://github.com/Pratyush-Tripathi-4592",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudyData | undefined {
  return projects.find((p) => p.slug === slug);
}

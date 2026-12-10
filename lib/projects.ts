export type ProjectStatus = "In development" | "Active development" | "Architecture" | "Prototype";

export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  summary: string;
  status: ProjectStatus;
  stack: string[];
  accent: string;
  monogram: string;
  role: string;
  repository: string;
  context: string;
  approach: string[];
  evidence: string;
  limitations: string;
};

export const projects: Project[] = [
  {
    slug: "api-pulse",
    name: "API PULSE",
    category: "Developer infrastructure",
    description: "An API monitoring platform designed to make endpoint health, incidents and response behaviour easier to understand.",
    summary: "A full-stack monitoring product with scheduled checks, status history and an operational overview.",
    status: "Active development",
    stack: ["Java", "Spring Boot", "Next.js", "TypeScript", "PostgreSQL", "Docker"],
    accent: "blue",
    monogram: "AP",
    role: "Product engineering and full-stack development",
    repository: "https://github.com/manyusialphonce/api-pulse",
    context: "API reliability is difficult to reason about when checks, response history and incident context are scattered. API PULSE explores a focused workspace for monitoring endpoint behaviour.",
    approach: [
      "Separate the monitoring API from the presentation layer.",
      "Model endpoint checks and response history as persistent records.",
      "Use scheduled execution to collect status observations.",
      "Surface incidents and recent availability in an operational dashboard."
    ],
    evidence: "The public repository documents a Spring Boot backend, Next.js frontend, PostgreSQL persistence, Flyway migrations, Docker configuration, endpoint scheduling and CI workflows.",
    limitations: "The repository documentation identifies network-level SSRF protections as work that must be completed before public production use. A passing CI workflow does not establish that every deployment or runtime path has been independently verified."
  },
  {
    slug: "scamguard-tz",
    name: "SCAMGUARD TZ",
    category: "Digital safety",
    description: "A Tanzania-focused digital safety initiative for reporting and reviewing suspicious links and online threats.",
    summary: "A public-facing reporting experience backed by serverless functions and a managed database.",
    status: "Active development",
    stack: ["TypeScript", "React", "Cloudflare Pages", "Workers", "D1"],
    accent: "coral",
    monogram: "SG",
    role: "Product design and full-stack implementation",
    repository: "https://github.com/manyusialphonce/scamguard-tz",
    context: "People encounter suspicious links and messages across everyday digital channels. SCAMGUARD TZ is being developed to support structured reporting and review rather than presenting every user submission as a confirmed threat.",
    approach: [
      "Provide a clear report-submission flow.",
      "Persist reports through Cloudflare D1.",
      "Use server-side validation and abuse controls for public submissions.",
      "Keep submitted reports distinct from reviewed or verified threats."
    ],
    evidence: "The public repository contains a React/TypeScript application, Cloudflare Pages Functions and D1 integration. The current report flow returns a reference after a report is saved for review.",
    limitations: "Production configuration, moderation workflows and remaining authentication/dashboard capabilities require further completion and verification. A submitted report is not automatically a verified threat."
  },
  {
    slug: "elmkusoma",
    name: "ELMKUSOMA",
    category: "Education technology",
    description: "An education platform concept connecting school operations, learning services and digital access.",
    summary: "A web platform with a React frontend and an Express/Prisma backend foundation.",
    status: "In development",
    stack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "Prisma", "PostgreSQL"],
    accent: "green",
    monogram: "EK",
    role: "Product engineering and application development",
    repository: "https://github.com/manyusialphonce/ELMKUSOMA",
    context: "Education services often span administration, access management and learning workflows. ELMKUSOMA explores a unified digital foundation for these needs.",
    approach: [
      "Build a component-based web interface.",
      "Use a structured backend with Prisma data access.",
      "Organise protected capabilities around authentication and role-aware access.",
      "Treat learning workflows as product modules rather than one crowded screen."
    ],
    evidence: "The repository documentation describes a React/Vite frontend, Express backend, Prisma and PostgreSQL, with authentication and school-related platform foundations.",
    limitations: "The completion status of live classes, recordings, quizzes, assignments and all payment flows has not been independently verified. The project is presented as work in development."
  },
  {
    slug: "tsmfip-platform",
    name: "TSMFIP",
    category: "Industry platform",
    description: "A digital platform concept for workflows across Tanzania’s fishing industry.",
    summary: "A domain-focused application covering licensing, catch records, marketplace and logistics workflows.",
    status: "Prototype",
    stack: ["React", "Vite", "Node.js", "Express", "SQLite"],
    accent: "teal",
    monogram: "TS",
    role: "Platform concept and application development",
    repository: "https://github.com/manyusialphonce/tsmfip-platform",
    context: "Fishing industry operations involve multiple stakeholders and connected workflows. TSMFIP explores how those activities could be represented in one digital platform.",
    approach: [
      "Map the domain into distinct operational modules.",
      "Represent licensing and catch records as structured workflows.",
      "Connect marketplace, storage and transport concepts.",
      "Keep compliance and reporting visible in the product model."
    ],
    evidence: "The repository describes React/Vite, Express and SQLite, with modules for licensing, catch records, marketplace, cold storage, transport and reporting.",
    limitations: "The repository describes simplified demonstration authentication. Production-grade identity, deployment status and current end-to-end test health require re-verification."
  },
  {
    slug: "tekora",
    name: "TEKORA",
    category: "Platform architecture",
    description: "A service-platform blueprint exploring how internet and digital infrastructure offerings could be organised into one experience.",
    summary: "A product and architecture foundation for a multi-category infrastructure services platform.",
    status: "Architecture",
    stack: ["Product architecture", "System design", "API planning", "Service modelling"],
    accent: "violet",
    monogram: "TK",
    role: "Product strategy and system architecture",
    repository: "https://github.com/manyusialphonce/TEKORA",
    context: "Infrastructure services are often fragmented across providers and dashboards. TEKORA explores a unified service catalogue and customer journey.",
    approach: [
      "Define service categories and customer-facing journeys.",
      "Map provider integrations and payment touchpoints.",
      "Identify platform boundaries and operational dependencies.",
      "Document the baseline before implementation."
    ],
    evidence: "The repository is a product and architecture documentation baseline describing service categories, pricing direction and planned provider integrations.",
    limitations: "The repository explicitly describes a discovery/documentation baseline. Production services, provider integrations, database implementation and deployment are not represented as complete."
  },
  {
    slug: "street-designer-auto",
    name: "STREET DESIGNER AUTO",
    category: "Automotive concept",
    description: "A digital product concept exploring an automotive design and customisation experience.",
    summary: "A frontend-led product exploration with a backend foundation that remains unfinished.",
    status: "Prototype",
    stack: ["Next.js", "TypeScript", "Java", "Spring Boot"],
    accent: "amber",
    monogram: "SD",
    role: "Personal product exploration",
    repository: "https://github.com/manyusialphonce/street-designer-auto",
    context: "The project explores a more visual and guided way to interact with automotive design ideas.",
    approach: [
      "Explore the product experience through a modern web interface.",
      "Establish a frontend structure that can evolve with the product.",
      "Lay groundwork for a future backend integration."
    ],
    evidence: "The repository contains a Next.js frontend and a Spring Boot backend scaffold.",
    limitations: "The repository documentation states that API integration and deployment are not complete. This is presented as a personal exploration, not a delivered client system."
  }
];
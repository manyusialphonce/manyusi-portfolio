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
    description: "A full-stack API monitoring MVP for tracking endpoint availability, response behaviour and downtime incidents.",
    summary: "Scheduled and manual HTTP checks, response history, incident tracking and an operational dashboard.",
    status: "Active development",
    stack: ["Java", "Spring Boot", "Next.js", "TypeScript", "PostgreSQL", "Docker"],
    accent: "blue",
    monogram: "AP",
    role: "Product engineering and full-stack development",
    repository: "https://github.com/manyusialphonce/api-pulse",
    context: "API reliability is difficult to assess when endpoint checks, response history and incident context are scattered. API PULSE brings these observations into one monitoring workspace.",
    approach: [
      "Separate the Spring Boot monitoring API from the Next.js presentation layer.",
      "Persist user-owned endpoints, check results and incident records in PostgreSQL.",
      "Run scheduled and manual HTTP checks and record response time and status codes.",
      "Present uptime observations, response-time trends and recent incidents in a dashboard."
    ],
    evidence: "The repository documents registration and JWT login, endpoint management, scheduled and manual checks, PostgreSQL with Flyway migrations, a responsive dashboard, Docker Compose and backend/frontend verification commands.",
    limitations: "This remains an MVP. The README explicitly requires network-level SSRF protections before public production deployment. Email verification, password reset, notifications, team workspaces, distributed scheduler locking and several follow-up dashboard screens are not implemented."
  },
  {
    slug: "scamguard-tz",
    name: "SCAMGUARD TZ",
    category: "Digital safety",
    description: "A Tanzania-focused digital-safety platform for inspecting suspicious links and messages, reporting scams and reviewing public threat notices.",
    summary: "A public reporting and analysis experience with Cloudflare serverless APIs, D1 persistence and role-aware account access.",
    status: "Active development",
    stack: ["TypeScript", "React", "Cloudflare Pages", "Pages Functions", "D1", "Turnstile"],
    accent: "coral",
    monogram: "SG",
    role: "Product design and full-stack implementation",
    repository: "https://github.com/manyusialphonce/scamguard-tz",
    context: "People encounter suspicious links and messages across everyday digital channels. SCAMGUARD TZ is being developed to support safer inspection and structured reporting while distinguishing heuristic analysis from verified threat intelligence.",
    approach: [
      "Provide URL and message inspection using deterministic, explainable local rules.",
      "Keep URL inspection from fetching the submitted destination.",
      "Separate private pending reports from reviewed and published threat notices.",
      "Use server-side validation, Turnstile and role-verified sessions for protected actions."
    ],
    evidence: "The repository documents the React/TypeScript application, Cloudflare Pages Functions, D1 data model, report submission, reviewed public threats, a unified sign-in flow, public user registration and server-managed sessions. A production deployment has also been configured.",
    limitations: "The scanner produces heuristic indicators, not proof that content is safe or malicious. A basic personal account workspace exists, but persistent scan history, saved items, learning quizzes and progress, and the remaining administration modules are not complete. Email verification and password-reset email delivery are not implemented, so new accounts remain unverified. Report submission also depends on the required Cloudflare D1 and Turnstile configuration."
  },
  {
    slug: "elmkusoma",
    name: "ELMKUSOMA",
    category: "Education technology",
    description: "A digital education platform for Tanzania, designed to connect school operations, learning services and digital access.",
    summary: "A React/Vite application and Express/Prisma backend with authentication, role-based access, school data and subscription/payment foundations.",
    status: "In development",
    stack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "Prisma", "PostgreSQL"],
    accent: "green",
    monogram: "EK",
    role: "Product engineering and application development",
    repository: "https://github.com/manyusialphonce/ELMKUSOMA",
    context: "Education services span administration, access management, learning content and payments. ELMKUSOMA aims to bring these connected workflows into one digital education platform, from early learning through higher education.",
    approach: [
      "Build the frontend and backend as separate applications connected through an HTTP API.",
      "Use Prisma and PostgreSQL for structured application data.",
      "Implement registration, login and role-based access around school and education workflows.",
      "Develop the platform in modules so learning, administration and payment capabilities can evolve independently."
    ],
    evidence: "The repository README reports end-to-end authentication/RBAC, geography and education reference data, schools, subscriptions and payment foundations. It documents a React/Vite frontend and an Express/Prisma/PostgreSQL backend.",
    limitations: "Live classes, recorded lessons, quizzes, assignments and notifications are identified as upcoming modules. The repository's module-level documentation should be consulted before describing any additional workflow as complete."
  },
  {
    slug: "tsmfip-platform",
    name: "TSMFIP",
    category: "Industry platform",
    description: "A full-stack prototype modelling connected workflows across Tanzania's small and medium-scale fishing industry.",
    summary: "A role-based industry workflow prototype covering licensing, catch records, marketplace, logistics, compliance and reporting.",
    status: "Prototype",
    stack: ["React", "Vite", "Node.js", "Express", "SQLite"],
    accent: "teal",
    monogram: "TS",
    role: "System analysis, design and full-stack implementation",
    repository: "https://github.com/manyusialphonce/tsmfip-platform",
    context: "Fishing industry operations involve fishers, buyers, officers, cooperatives and service providers. TSMFIP models how licensing, catch verification, trade and logistics can connect through role-specific workflows.",
    approach: [
      "Translate the system use cases into modules for the platform's stakeholder roles.",
      "Enforce key business rules in the Express backend, including catch verification and order acceptance.",
      "Use SQLite to persist the prototype's users, licenses, catches, stock, orders and payments.",
      "Exercise the main use cases with an automated end-to-end test script."
    ],
    evidence: "The repository documents eight actor roles, licensing and catch workflows, marketplace orders, cold storage, transport, compliance and reports. It also documents signed PDF license certificates and payment receipts, plus a 19-check backend end-to-end test script.",
    limitations: "This is a demonstration/grading prototype, not a production service. Authentication uses a simplified bearer value without token signing or expiry; mobile-money payments and SMS are simulated, and the README recommends replacing the auth and persistence approach before real deployment."
  },
  {
    slug: "tekora",
    name: "TEKORA",
    category: "Platform architecture",
    description: "A product and architecture blueprint for a unified technology-services platform.",
    summary: "A discovery baseline defining service discovery, customer/developer experiences, operations and connected platform capabilities.",
    status: "Architecture",
    stack: ["Product architecture", "System design", "API planning", "Service modelling"],
    accent: "violet",
    monogram: "TK",
    role: "Product strategy and system architecture",
    repository: "https://github.com/manyusialphonce/TEKORA",
    context: "Technology services are often fragmented across providers, products and dashboards. TEKORA explores a unified platform for discovering, purchasing, provisioning, configuring and managing a broad range of services.",
    approach: [
      "Define the public marketplace, customer/developer portal and internal operations surfaces.",
      "Model service categories, lifecycle workflows and shared platform capabilities.",
      "Map provider integrations, payment touchpoints, security boundaries and operational dependencies.",
      "Establish phase gates, requirement traceability and evidence-based implementation governance before coding."
    ],
    evidence: "The repository contains a master platform blueprint, implementation guidance, architecture direction, service-catalogue planning, governance rules and a phased roadmap. Its README clearly identifies the repository as a documentation-only baseline.",
    limitations: "No application implementation, database schema, infrastructure, provider integration, deployment or passing test suite is claimed. The service catalogue, commercial assumptions, provider capabilities and regulatory pathways remain subject to validation."
  },
  {
    slug: "street-designer-auto",
    name: "STREET DESIGNER AUTO",
    category: "Automotive concept",
    description: "A personal automotive product exploration centred on a premium digital interior showroom experience.",
    summary: "A Next.js frontend exploration with a Spring Boot backend scaffold and a documented target architecture.",
    status: "Prototype",
    stack: ["Next.js", "React", "TypeScript", "Java", "Spring Boot", "PostgreSQL"],
    accent: "amber",
    monogram: "SD",
    role: "Personal product exploration",
    repository: "https://github.com/manyusialphonce/street-designer-auto",
    context: "The project explores a more visual and guided digital experience for automotive interior design and customisation, with a frontend and backend intended to evolve together.",
    approach: [
      "Explore the product direction through a premium, frontend-led experience.",
      "Establish a Next.js application and a Spring Boot service scaffold.",
      "Document the intended API, persistence and domain boundaries for future integration."
    ],
    evidence: "The repository contains a Next.js frontend, a Spring Boot backend scaffold and technical documentation for the intended API and PostgreSQL architecture.",
    limitations: "The README identifies the frontend as a v0-generated marketing-site baseline. Backend API endpoints, database schema/migrations, frontend-backend integration and deployment remain incomplete. This is a personal exploration, not a delivered client system."
  }
];

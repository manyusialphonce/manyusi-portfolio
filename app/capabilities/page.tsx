import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Blocks, BrainCircuit, Braces, Database, GitBranch, Layers3, Search, ShieldCheck } from "lucide-react";
import styles from "./capabilities.module.css";

export const metadata: Metadata = {
  title: "Capabilities",
  description: "The software engineering, product development and system design areas Asimwe Manyusi Alphonce works across.",
};

const areas = [
  { icon: Blocks, number: "01", title: "Frontend development", summary: "Building the part of a product people see, navigate and use.", detail: "I work on responsive web interfaces, page structure, reusable components and user flows. I pay attention to clarity, accessibility and how an interface behaves across screen sizes.", tools: ["React", "Next.js", "TypeScript", "HTML", "CSS"] },
  { icon: Braces, number: "02", title: "Backend development", summary: "Creating the application logic and services behind the interface.", detail: "This includes designing API endpoints, implementing business rules, handling requests and connecting application features to data and external services.", tools: ["Java", "Spring Boot", "Node.js", "REST APIs"] },
  { icon: Database, number: "03", title: "Data and persistence", summary: "Organising information so applications can store and use it reliably.", detail: "I work with relational data models, queries, schema changes and application-to-database integration, while considering consistency and access patterns.", tools: ["PostgreSQL", "MySQL", "SQLite", "Prisma", "Migrations"] },
  { icon: Layers3, number: "04", title: "System design", summary: "Thinking about how the parts of a product fit and communicate.", detail: "I consider component boundaries, data flow, integrations, deployment constraints and maintainability. The goal is an architecture that fits the actual problem without unnecessary complexity.", tools: ["Modular architecture", "API contracts", "Integration design", "Technical analysis"] },
  { icon: ShieldCheck, number: "05", title: "Quality and security", summary: "Building confidence that a system behaves as intended and protects its users.", detail: "I consider validation, authentication, authorisation, privacy, error handling and testing as part of the development process, not tasks to postpone until the end.", tools: ["Testing", "Access control", "Input validation", "Security review", "Error handling"] },
  { icon: GitBranch, number: "06", title: "Delivery and infrastructure", summary: "Preparing software to be built, maintained and delivered consistently.", detail: "I use version control and development workflows, containerisation and deployment platforms while documenting setup, configuration and operational limitations.", tools: ["Git", "GitHub", "Docker", "CI workflows", "Cloudflare"] },
  { icon: Search, number: "07", title: "Product thinking and research", summary: "Connecting technical work to the need it is meant to address.", detail: "I enjoy understanding requirements, researching possible approaches, comparing trade-offs and shaping ideas into clear, testable implementation plans.", tools: ["Problem discovery", "System analysis", "Technical research", "Prototyping", "Trade-off analysis"] },
  { icon: BrainCircuit, number: "08", title: "AI-assisted workflows", summary: "Using AI tools to support development without surrendering engineering judgement.", detail: "I explore AI-assisted coding, prompt design and automation as ways to improve productivity. Generated output still needs review, testing and human verification.", tools: ["AI coding tools", "Prompt design", "Workflow automation", "Code review support", "Human verification"] },
];

export default function CapabilitiesPage() {
  return (
    <div className={`page-shell section-shell ${styles.page}`}>
      <header className={styles.hero}>
        <p className="eyebrow">CAPABILITIES / WHAT I WORK ACROSS</p>
        <h1>Across the stack.<br/><em>Connected by purpose.</em></h1>
        <p>I work across different parts of software development, from the interface a person uses to the services and data behind it. My focus is not simply collecting tools; it is understanding what a product needs and choosing a practical way to build it.</p>
        <div className={styles.heroMeta}><span>SOFTWARE DEVELOPMENT</span><i/><span>PRODUCT ENGINEERING</span><i/><span>SYSTEMS THINKING</span></div>
      </header>

      <section className={styles.areas} aria-labelledby="areas-title">
        <div className={styles.sectionHead}><div><p className="eyebrow">AREAS OF PRACTICE</p><h2 id="areas-title">The parts that make<br/><em>a product work.</em></h2></div><p>Each area connects to the others. The right balance depends on the product, its users and the constraints of the project.</p></div>
        <div className={styles.grid}>
          {areas.map(({icon:Icon,number,title,summary,detail,tools})=>(
            <article className={styles.card} key={number}>
              <div className={styles.cardTop}><span>{number}</span><Icon size={21} strokeWidth={1.6}/></div>
              <h3>{title}</h3><p className={styles.summary}>{summary}</p><p className={styles.detail}>{detail}</p>
              <div className={styles.tags}>{tools.map(tool=><span key={tool}>{tool}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.note}>
        <div><p className="eyebrow">A NOTE ON EXPERIENCE</p><h2>Tools are part of the work.<br/><em>Judgement matters more.</em></h2></div>
        <p>This page describes areas I work in, practise or actively explore. It is not a claim that I have equal depth in every tool, hold certifications in all of them or have used each one in a production environment. My project case studies provide context about the work and its current stage.</p>
      </section>

      <section className={styles.bottom}>
        <div><p className="eyebrow">SEE THE WORK IN CONTEXT</p><h2>Capabilities become meaningful<br/>when applied to <em>real problems.</em></h2></div>
        <div className={styles.bottomLinks}><Link className="button button-primary" href="/work/">Explore projects <ArrowUpRight size={16}/></Link><Link className="text-link" href="/engineering/">How I approach engineering <ArrowUpRight size={15}/></Link></div>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, BookOpen, CheckCircle2, ClipboardList,
  Code2, Compass, FileCheck2, Layers3, LockKeyhole, Search, ShieldCheck,
  TestTube2, Wrench,
} from "lucide-react";
import styles from "./engineering.module.css";

export const metadata: Metadata = {
  title: "Engineering",
  description: "How I approach software engineering: understanding problems, designing systems, building carefully and verifying results.",
};

const principles = [
  {
    number: "01",
    icon: Compass,
    title: "Understand the problem first",
    description: "Before choosing a framework or writing code, I clarify who needs the solution, what they are trying to do and what success should look like.",
    practice: "Define the problem, users, constraints and acceptance criteria.",
  },
  {
    number: "02",
    icon: Search,
    title: "Audit before changing",
    description: "In an existing product, I first study its structure, dependencies and current behaviour. This helps protect working features and reveals the real source of a problem.",
    practice: "Inspect the architecture, data flow, existing tests and known issues.",
  },
  {
    number: "03",
    icon: Layers3,
    title: "Design the whole system",
    description: "A product is more than its interface. I consider how the frontend, backend, database, integrations and infrastructure communicate and depend on one another.",
    practice: "Set clear boundaries, data contracts and responsibilities between components.",
  },
  {
    number: "04",
    icon: LockKeyhole,
    title: "Treat security as part of the design",
    description: "Security should not be an afterthought. Access control, input validation, privacy, secret handling and abuse scenarios belong in the requirements from the beginning.",
    practice: "Review trust boundaries, permissions, sensitive data and failure paths.",
  },
  {
    number: "05",
    icon: Code2,
    title: "Implement with intention",
    description: "I prefer understandable code and changes that solve the stated problem without adding unnecessary complexity or replacing working parts without reason.",
    practice: "Build in small, reviewable steps and keep responsibilities clear.",
  },
  {
    number: "06",
    icon: TestTube2,
    title: "Test behaviour, not assumptions",
    description: "A successful build is only one signal. Important flows also need tests and practical checks so that the system behaves as expected for real users.",
    practice: "Run automated tests, inspect edge cases and check key user journeys.",
  },
  {
    number: "07",
    icon: ShieldCheck,
    title: "Verify and harden",
    description: "I compare the result with the original requirements, check regressions and address reliability or security gaps before considering work complete.",
    practice: "Review evidence, error handling, configuration and operational risks.",
  },
  {
    number: "08",
    icon: BookOpen,
    title: "Document what matters",
    description: "Useful engineering work should be understandable by the next person. Important decisions, setup instructions, limitations and remaining work should be visible.",
    practice: "Update technical notes, README files and implementation reports.",
  },
];

const deliverySteps = [
  { label: "Understand", detail: "Clarify the need", icon: Compass },
  { label: "Audit", detail: "Inspect what exists", icon: Search },
  { label: "Plan", detail: "Choose a safe approach", icon: ClipboardList },
  { label: "Implement", detail: "Build the change", icon: Code2 },
  { label: "Test", detail: "Check expected behaviour", icon: TestTube2 },
  { label: "Verify", detail: "Confirm with evidence", icon: FileCheck2 },
  { label: "Harden", detail: "Address risks", icon: Wrench },
  { label: "Document", detail: "Make it maintainable", icon: BookOpen },
];

export default function EngineeringPage() {
  return (
    <div className={`page-shell section-shell ${styles.page}`}>
      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className="eyebrow">ENGINEERING PRACTICE / HOW I WORK</p>
          <h1>Good software is<br />built on <em>good decisions.</em></h1>
          <p className={styles.lead}>
            I approach engineering as more than writing code. It is the process of understanding a real problem,
            making thoughtful technical decisions, building a dependable solution and checking that it actually works.
          </p>
          <div className={styles.heroLinks}>
            <Link className="button button-primary" href="/work/">Explore selected work <ArrowUpRight size={16}/></Link>
            <a className="text-link" href="#my-process">See my process <ArrowRight size={15}/></a>
          </div>
        </div>
        <aside className={styles.heroAside} aria-label="Engineering approach">
          <span className={styles.asideLabel}>THE PRINCIPLE</span>
          <span className={styles.asideMark}>01<span>/</span>08</span>
          <p>Understand deeply.<br/><em>Build deliberately.</em><br/>Verify honestly.</p>
          <span className={styles.asideFoot}>FROM PROBLEM TO PROVEN RESULT</span>
        </aside>
      </header>

      <section className={styles.introBand} aria-label="Engineering perspective">
        <p className="eyebrow">MY PERSPECTIVE</p>
        <p>Technology should solve a problem for someone. The quality of a product depends not only on what it can do, but also on how safely, clearly and reliably it does it.</p>
      </section>

      <section className={styles.principles} aria-labelledby="principles-title">
        <div className={styles.sectionHead}>
          <div><p className="eyebrow">THE WAY I THINK</p><h2 id="principles-title">Eight principles.<br/><em>One consistent standard.</em></h2></div>
          <p>These principles guide how I approach new products, existing codebases and technical challenges. They are practical habits, not just statements.</p>
        </div>
        <div className={styles.principleGrid}>
          {principles.map(({number,icon:Icon,title,description,practice})=>(
            <article className={styles.principleCard} key={number}>
              <div className={styles.cardTop}><span>{number}</span><Icon size={20} strokeWidth={1.6}/></div>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className={styles.practice}><CheckCircle2 size={14}/><span>{practice}</span></div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.process} id="my-process" aria-labelledby="process-title">
        <div className={styles.processHead}>
          <p className="eyebrow">A PRACTICAL DELIVERY CYCLE</p>
          <h2 id="process-title">From the first question<br/>to <em>a verified result.</em></h2>
          <p>This is the working sequence I use to keep complex tasks organised. The depth of each stage changes with the project, its risks and its constraints.</p>
        </div>
        <ol className={styles.steps}>
          {deliverySteps.map(({label,detail,icon:Icon},index)=>(
            <li key={label}>
              <span className={styles.stepNumber}>0{index+1}</span>
              <span className={styles.stepIcon}><Icon size={18}/></span>
              <span className={styles.stepText}><strong>{label}</strong><small>{detail}</small></span>
            </li>
          ))}
        </ol>
        <p className={styles.sequence}>UNDERSTAND <span>→</span> AUDIT <span>→</span> PLAN <span>→</span> IMPLEMENT <span>→</span> TEST <span>→</span> VERIFY <span>→</span> HARDEN <span>→</span> DOCUMENT</p>
      </section>

      <section className={styles.quality} aria-labelledby="quality-title">
        <div><p className="eyebrow">WHAT QUALITY MEANS TO ME</p><h2 id="quality-title">Not just “it runs”.<br/><em>It must hold up.</em></h2></div>
        <div className={styles.qualityList}>
          <article><span>01</span><div><h3>Useful to the people using it</h3><p>The product addresses the intended need and its main workflows make sense.</p></div></article>
          <article><span>02</span><div><h3>Understandable to the people maintaining it</h3><p>The structure, naming and documentation help another developer follow the system.</p></div></article>
          <article><span>03</span><div><h3>Careful with data and access</h3><p>Information is handled responsibly, and users can access only what they are permitted to use.</p></div></article>
          <article><span>04</span><div><h3>Supported by evidence</h3><p>Tests and checks show what has been verified, while limitations and unfinished work remain explicit.</p></div></article>
        </div>
      </section>

      <section className={styles.closing}>
        <div><p className="eyebrow">ENGINEERING IN PRACTICE</p><h2>Principles matter most<br/>when they meet <em>real work.</em></h2><p>Explore selected projects to see the kinds of problems I work on, the technologies involved and the current scope of each project.</p></div>
        <Link className="button button-primary" href="/work/">View projects <ArrowUpRight size={16}/></Link>
      </section>
    </div>
  );
}

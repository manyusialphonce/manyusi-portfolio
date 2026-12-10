import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, GraduationCap, Mail, MapPin, Wrench } from "lucide-react";
import styles from "./cv.module.css";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description: "Professional profile, engineering focus and education background of Asimwe Manyusi Alphonce.",
};

const strengths = ["Full-stack web development", "Frontend and backend integration", "API and database development", "System analysis and architecture", "Testing, security and technical documentation"];

export default function CvPage() {
  return (
    <div className={`page-shell section-shell ${styles.page}`}>
      <header className={styles.hero}>
        <p className="eyebrow">CURRICULUM VITAE / PROFESSIONAL PROFILE</p>
        <h1>Asimwe Manyusi<br/><em>Alphonce.</em></h1>
        <p className={styles.role}>FULL-STACK ENGINEER · SOFTWARE DEVELOPER · TECHNOLOGY BUILDER</p>
        <p className={styles.summary}>I build web applications and software systems, bringing together frontend development, backend engineering and product thinking. I am interested in creating practical digital solutions that are clear to use, carefully engineered and dependable.</p>
        <div className={styles.meta}><span><MapPin size={14}/> Tanzania</span><a href="mailto:manyusialphonce2002@gmail.com"><Mail size={14}/> manyusialphonce2002@gmail.com</a></div>
      </header>
      <div className={styles.columns}>
        <main className={styles.main}>
          <section><p className="eyebrow">PROFILE</p><h2>Professional summary</h2><p>I approach software development by first understanding the problem and the people who need a solution. I work across user interfaces, application services, APIs and data, with attention to system structure, security, maintainability and verification.</p><p>Alongside engineering, I have entrepreneurial interests through Manyusi Technologies Limited, connecting software development with practical technology and business needs.</p></section>
          <section><p className="eyebrow">ENGINEERING FOCUS</p><h2>Areas of practice</h2><ul className={styles.strengths}>{strengths.map(item=><li key={item}>{item}</li>)}</ul></section>
          <section><p className="eyebrow">SELECTED WORK</p><h2>Projects and product work</h2><p>My portfolio includes software projects and product explorations across developer infrastructure, digital safety, education and business services. Each project page describes its purpose, my contribution and its current level of completion.</p><Link className="text-link" href="/work/">Review selected projects <ArrowUpRight size={15}/></Link></section>
        </main>
        <aside className={styles.aside}>
          <section><span className={styles.asideIcon}><GraduationCap size={19}/></span><p className="eyebrow">EDUCATION</p><h3>Computer Engineering</h3><p>Dar es Salaam Institute of Technology (DIT)</p><small>Academic background</small></section>
          <section><span className={styles.asideIcon}><BriefcaseBusiness size={19}/></span><p className="eyebrow">ENTREPRENEURSHIP</p><h3>Manyusi Technologies Limited</h3><p>Software development and technology solutions.</p></section>
          <section><span className={styles.asideIcon}><Wrench size={19}/></span><p className="eyebrow">TECHNOLOGY</p><h3>Working toolkit</h3><p>Java · TypeScript · React · Next.js · Spring Boot · Node.js · PostgreSQL · MySQL · Docker · Cloudflare</p></section>
        </aside>
      </div>
      <footer className={styles.footer}><div><p className="eyebrow">LET’S CONNECT</p><h2>Have an opportunity<br/>or a project in mind?</h2></div><Link className="button button-primary" href="/contact/">Contact me <ArrowUpRight size={16}/></Link></footer>
      <p className={styles.notice}>This page is a concise online professional profile, not a downloadable or fully detailed CV. A formal CV can be added when the complete and current employment history, dates and qualifications are ready to verify.</p>
    </div>
  );
}

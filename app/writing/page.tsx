import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Code2, FlaskConical, Lightbulb, NotebookPen } from "lucide-react";
import styles from "./writing.module.css";

export const metadata: Metadata = {
  title: "Writing",
  description: "Technical notes, research interests and practical lessons from software development by Asimwe Manyusi Alphonce.",
};

const themes = [
  { icon: Code2, title: "Software engineering", text: "Clear explanations of programming concepts, development practices and lessons from building applications." },
  { icon: FlaskConical, title: "Research and security", text: "Notes on technical research, application security, system reliability and evaluating engineering decisions." },
  { icon: Lightbulb, title: "Product and innovation", text: "Ideas about turning problems into useful digital products, understanding users and building with purpose." },
];

export default function WritingPage() {
  return (
    <div className={`page-shell section-shell ${styles.page}`}>
      <header className={styles.hero}>
        <p className="eyebrow">WRITING / NOTES & PERSPECTIVES</p>
        <h1>Ideas worth<br/><em>understanding.</em></h1>
        <p>A place for technical explanations, research notes and lessons from building software. I want each piece to make a topic clearer, share something useful or explain the thinking behind a practical solution.</p>
      </header>
      <section className={styles.topics} aria-labelledby="topics-title">
        <div className={styles.sectionHead}><div><p className="eyebrow">AREAS I WANT TO EXPLORE</p><h2 id="topics-title">Writing with<br/><em>a purpose.</em></h2></div><p>These are the themes that shape the notes and articles I plan to publish. I would rather share careful, useful work than publish simply to fill a page.</p></div>
        <div className={styles.topicGrid}>{themes.map(({icon:Icon,title,text},i)=><article key={title}><div><span>0{i+1}</span><Icon size={21}/></div><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <section className={styles.empty} aria-labelledby="empty-title">
        <span className={styles.emptyIcon}><NotebookPen size={23}/></span>
        <p className="eyebrow">PUBLICATION STATUS</p>
        <h2 id="empty-title">The first articles are<br/><em>still taking shape.</em></h2>
        <p>There are no published articles here yet. When I publish, this page will hold the full articles and supporting resources. Until then, you can explore my code and project work.</p>
        <div className={styles.actions}><Link className="button button-primary" href="/work/">Explore project work <ArrowUpRight size={16}/></Link><a className="text-link" href="https://github.com/manyusialphonce" target="_blank" rel="noreferrer"><BookOpen size={15}/> Find me on GitHub <ArrowUpRight size={14}/></a></div>
      </section>
    </div>
  );
}

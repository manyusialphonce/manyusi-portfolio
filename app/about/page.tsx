import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Code2, Layers3, ShieldCheck, Lightbulb, Building2, GraduationCap, Workflow } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: "Meet Asimwe Manyusi Alphonce, a Tanzania-based full-stack engineer and technology builder focused on practical software, product development and reliable systems.",
};

const focus = [
  { icon: Code2, title: "Full-stack engineering", text: "Building across frontend and backend: user interfaces, APIs, business logic, data models and the integrations that connect them." },
  { icon: Layers3, title: "Product and systems thinking", text: "Looking beyond individual screens or features to understand workflows, system boundaries, trade-offs and the complete product experience." },
  { icon: ShieldCheck, title: "Security and reliability", text: "Treating validation, access control, data integrity, failure handling, testing and maintainability as core engineering concerns." },
  { icon: Lightbulb, title: "Practical innovation", text: "Exploring how technology can solve real problems and turn promising ideas into useful, testable digital solutions." },
];

const principles = [
  ["Understand the problem", "Start with users, requirements, constraints and the real outcome—not assumptions or premature code."],
  ["Audit before changing", "Understand the existing architecture and preserve working functionality before proposing improvements."],
  ["Design for the whole system", "Consider data, security, integrations, operations, performance and future maintenance together."],
  ["Build in verifiable steps", "Implement incrementally, test important paths and distinguish completed work from work that still needs verification."],
  ["Be honest about trade-offs", "Document limitations, avoid inflated claims and choose solutions that fit the actual problem and resources."],
];

const technologies = [
  ["Languages & application development", "Java · JavaScript · TypeScript"],
  ["Frontend", "Next.js · React · HTML · CSS"],
  ["Backend", "Spring Boot · Node.js · REST APIs"],
  ["Data & infrastructure", "PostgreSQL · MySQL · Redis · Docker · Cloudflare"],
];

export default function AboutPage() {
  return (
    <div className="page-shell section-shell about-page">
      <div className="page-intro">
        <p className="eyebrow">THE PERSON BEHIND THE CODE</p>
        <h1>I'm Asimwe Manyusi<br /><em>Alphonce.</em></h1>
        <p>I’m a Tanzania-based Full-Stack Engineer, software developer and technology builder. I work across software engineering, product development and systems architecture—with a focus on building practical digital products that solve meaningful problems.</p>
      </div>

      <section className="about-story" aria-labelledby="about-story-title">
        <div className="about-story-photo">
          <div className="about-profile-image-wrap">
            <Image src="/images/PXL_20261204_090106957.PORTRAIT.jpg" alt="Asimwe Manyusi Alphonce" fill sizes="(max-width: 720px) 90vw, 390px" className="about-profile-image" />
          </div>
          <span className="about-photo-index">ASIMWE MANYUSI ALPHONCE · TANZANIA</span>
        </div>
        <div className="about-story-copy">
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <h2 id="about-story-title">I enjoy turning complex ideas into <em>working systems.</em></h2>
          <p>I’m interested in the full journey of creating technology: understanding a problem, shaping the product, designing the architecture, writing the software, integrating services and checking that the result behaves as expected.</p>
          <p>My work spans frontend experiences and backend systems. I enjoy the connection between what a person sees on screen and the engineering underneath it—APIs, databases, authentication, business rules, infrastructure and the decisions that make a product dependable.</p>
          <p>I’m also an entrepreneur and build technology solutions through <strong>Manyusi Technologies Limited</strong>, with an interest in software products and broader IT solutions. That perspective keeps me attentive not only to whether something can be built, but also to whether it is useful, sustainable and appropriate for the people who will use it.</p>
          <p>I’m based in Tanzania and interested in building for local needs while applying engineering practices that can support products and teams beyond one market.</p>
        </div>
      </section>

      <section className="about-focus-section">
        <div className="section-heading">
          <div><p className="eyebrow">WHAT I WORK ON</p><h2>Where engineering<br /><em>meets real needs.</em></h2></div>
          <p className="section-heading-aside-text">I’m most interested in work where product decisions, technical execution and real-world constraints have to come together.</p>
        </div>
        <div className="about-focus-grid">
          {focus.map(({icon: Icon,title,text}, index) => <article className="about-focus-card" key={title}><div className="about-focus-card-top"><Icon size={21}/><span>0{index+1}</span></div><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>

      <section className="about-journey">
        <div className="about-journey-heading"><p className="eyebrow">MY JOURNEY</p><h2>Learning, building<br />and <em>growing through practice.</em></h2></div>
        <div className="about-journey-content">
          <article><span className="about-journey-icon"><GraduationCap size={20}/></span><div><h3>Computer engineering foundation</h3><p>My academic path includes Computer Engineering at the Dar es Salaam Institute of Technology (DIT), supporting my interest in how software and computing systems work from the ground up.</p></div></article>
          <article><span className="about-journey-icon"><Workflow size={20}/></span><div><h3>Learning through building</h3><p>I develop and explore digital platforms across areas such as education, digital safety, business services and operational workflows. Each project is an opportunity to understand a problem domain and make better engineering decisions.</p></div></article>
          <article><span className="about-journey-icon"><Building2 size={20}/></span><div><h3>Technology and entrepreneurship</h3><p>Through Manyusi Technologies Limited, I’m interested in connecting software development with practical technology services and solutions that organisations and people can use.</p></div></article>
        </div>
      </section>

      <section className="about-technologies">
        <div><p className="eyebrow">TOOLS I WORK WITH</p><h2>A practical, evolving<br /><em>engineering toolkit.</em></h2><p className="about-tech-intro">The tools below reflect technologies I work with or explore across projects. I choose a stack based on the problem, constraints and long-term needs—not because a tool is fashionable.</p></div>
        <div className="about-tech-list">{technologies.map(([group,items])=><div className="about-tech-row" key={group}><h3>{group}</h3><p>{items}</p></div>)}</div>
      </section>

      <section className="about-principles">
        <div className="about-principles-heading"><p className="eyebrow">HOW I THINK AND WORK</p><h2>Good engineering is<br /><em>intentional.</em></h2></div>
        <div className="about-principles-list">{principles.map(([title,text],index)=><article key={title}><span>0{index+1}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
      </section>

      <section className="about-outside">
        <p className="eyebrow">BEYOND WRITING CODE</p>
        <h2>I’m curious about the bigger picture: <em>technology, business, research and innovation.</em></h2>
        <p>I enjoy exploring ideas, understanding how systems and organisations work, learning new technologies and collaborating with people who want to create useful things. I see software as a tool for solving problems—not the goal by itself.</p>
        <div className="about-page-cta"><Link className="button button-primary" href="/work/">Explore selected work <ArrowUpRight size={17}/></Link><Link className="text-link" href="/contact/">Get in touch <ArrowUpRight size={16}/></Link></div>
      </section>
    </div>
  );
}

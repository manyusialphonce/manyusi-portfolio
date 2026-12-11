import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Code2, Layers3, ShieldCheck, Lightbulb, Building2, GraduationCap, Workflow } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: "Get to know Asimwe Manyusi Alphonce: a Tanzania-based full-stack engineer, technology builder and entrepreneur creating practical digital solutions.",
};

const focus = [
  { icon: Code2, title: "Building software", text: "I create the parts people use and the systems that make them work, from websites and applications to the services and APIs behind them." },
  { icon: Layers3, title: "Understanding the whole product", text: "I think about more than how a screen looks. I consider the user's journey, the problem being solved and how all parts of a product fit together." },
  { icon: ShieldCheck, title: "Making systems dependable", text: "I pay attention to security, data accuracy, testing and how a system behaves when something goes wrong, not only when everything works." },
  { icon: Lightbulb, title: "Solving practical problems", text: "I explore ideas and turn them into useful digital solutions, with the needs of real people and organisations in mind." },
];

const principles = [
  ["Understand before building", "I first try to understand the problem, who it affects and what a useful solution should achieve."],
  ["Respect what already works", "When improving an existing product, I study how it is built and avoid changing working parts without a good reason."],
  ["Think beyond the interface", "A good product needs more than attractive screens. Its data, security, performance and day-to-day operation matter too."],
  ["Test what I build", "I work in clear steps, check important features and verify results instead of assuming that code is correct because it runs."],
  ["Be honest about the result", "I communicate what is complete, what is still being improved and what has not yet been verified."],
];

const technologies = [
  ["Programming languages", "Java · JavaScript · TypeScript"],
  ["Web development", "Next.js · React · HTML · CSS"],
  ["Backend development", "Spring Boot · Node.js · REST APIs"],
  ["Databases & infrastructure", "PostgreSQL · MySQL · Redis · Docker · Cloudflare"],
];

export default function AboutPage() {
  return (
    <div className="page-shell section-shell about-page">
      <div className="page-intro">
        <p className="eyebrow">GET TO KNOW ME</p>
        <h1>I&apos;m Asimwe Manyusi<br /><em>Alphonce.</em></h1>
        <p>I’m a Full-Stack Engineer, software developer and technology builder from Tanzania. I build digital products and systems. I enjoy taking an idea from the first question, “How could this work?”, to a solution people can actually use.</p>
      </div>

      <section className="about-story" aria-labelledby="about-story-title">
        <div className="about-story-photo">
          <div className="about-profile-image-wrap">
            <Image src="/images/7383c19728a07ddfc14fb25cac543a9a.webp" alt="Asimwe Manyusi Alphonce working through notes at a desk" fill sizes="(max-width: 720px) 90vw, 390px" className="about-profile-image" />
          </div>
          <span className="about-photo-index">ASIMWE MANYUSI ALPHONCE · TANZANIA</span>
        </div>
        <div className="about-story-copy">
          <p className="eyebrow">WHO I AM</p>
          <h2 id="about-story-title">I build technology to make <em>useful things possible.</em></h2>
          <p>At the centre of my work is a simple interest: understanding how things work and finding ways to make them work better. That interest led me into software development, where I can combine logical thinking, creativity and problem-solving to build tools that address real needs.</p>
          <p>As a full-stack engineer, I work on both sides of an application. The frontend is what people see and interact with; the backend handles the rules, information and processes that support it. I enjoy bringing those parts together so the experience feels clear to the user and works reliably behind the scenes.</p>
          <p>I’m also an entrepreneur through <strong>Manyusi Technologies Limited</strong>, where my interest in technology connects with business and practical IT solutions. This has shaped how I look at products: they should not simply be technically interesting; they should solve a real problem and make sense for the people or organisation using them.</p>
          <p>I’m based in Tanzania, and I’m interested in building solutions that respond to needs in my community while meeting sound engineering standards that can serve users in other places too.</p>
        </div>
      </section>

      <section className="about-focus-section" aria-labelledby="about-focus-title">
        <div className="section-heading">
          <div><p className="eyebrow">WHAT I DO</p><h2 id="about-focus-title">From an idea to a<br /><em>working solution.</em></h2></div>
          <p className="section-heading-aside-text">My work brings together software development, product thinking and careful problem-solving. These are the areas I enjoy working across.</p>
        </div>
        <div className="about-focus-grid">
          {focus.map(({icon: Icon,title,text}, index) => <article className="about-focus-card" key={title}><div className="about-focus-card-top"><Icon size={21}/><span>0{index+1}</span></div><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>

      <section className="about-journey" aria-labelledby="about-journey-title">
        <div className="about-journey-heading"><p className="eyebrow">MY BACKGROUND</p><h2 id="about-journey-title">A journey shaped by<br /><em>learning and building.</em></h2></div>
        <div className="about-journey-content">
          <article><span className="about-journey-icon"><GraduationCap size={20}/></span><div><h3>Computer Engineering</h3><p>My academic background includes Computer Engineering studies at the Dar es Salaam Institute of Technology (DIT). This has strengthened my interest in computing, problem-solving and understanding the technology behind the products we use.</p></div></article>
          <article><span className="about-journey-icon"><Workflow size={20}/></span><div><h3>Learning by creating</h3><p>I believe practical experience is an important part of becoming an engineer. I learn by studying technologies, experimenting with ideas and developing projects in different problem areas, including education, digital safety and business services.</p></div></article>
          <article><span className="about-journey-icon"><Building2 size={20}/></span><div><h3>Connecting technology with business</h3><p>My entrepreneurial interests have taught me to consider the purpose behind a product: who needs it, what difficulty it addresses and how it can remain useful over time.</p></div></article>
        </div>
      </section>

      <section className="about-principles" aria-labelledby="about-principles-title">
        <div className="about-principles-heading"><p className="eyebrow">HOW I WORK</p><h2 id="about-principles-title">Good work starts<br />with <em>good thinking.</em></h2></div>
        <div className="about-principles-list">{principles.map(([title,text],index)=><article key={title}><span>0{index+1}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
      </section>

      <section className="about-technologies" aria-labelledby="about-technologies-title">
        <div><p className="eyebrow">MY TOOLKIT</p><h2 id="about-technologies-title">The tools I use<br /><em>to bring ideas to life.</em></h2><p className="about-tech-intro">These are some of the technologies I work with or explore. I choose tools according to the problem, the project’s needs and the people who will maintain it. This list reflects my working toolkit, not a list of certifications.</p></div>
        <div className="about-tech-list">{technologies.map(([group,items])=><div className="about-tech-row" key={group}><h3>{group}</h3><p>{items}</p></div>)}</div>
      </section>

      <section className="about-outside" aria-labelledby="about-outside-title">
        <p className="eyebrow">WHAT DRIVES ME</p>
        <h2 id="about-outside-title">There is more to technology than code: <em>people, ideas and impact.</em></h2>
        <p>I’m curious about software engineering, system architecture, artificial intelligence, business, research and innovation. I enjoy learning, asking questions and working with people who want to turn thoughtful ideas into something useful. For me, technology is most valuable when it improves how people learn, work, communicate or solve problems.</p>
        <div className="about-page-cta"><Link className="button button-primary" href="/work/">Explore my work <ArrowUpRight size={17}/></Link><Link className="text-link" href="/contact/">Let’s connect <ArrowUpRight size={16}/></Link></div>
      </section>
    </div>
  );
}

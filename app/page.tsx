import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Layers3, ShieldCheck, Workflow, Code2, Mail } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/projects";

const disciplines = [
  { icon: Code2, title: "Full-stack development", text: "Building user-facing applications and the backend services that support them." },
  { icon: Layers3, title: "Product engineering", text: "Turning requirements and ideas into coherent, usable digital products." },
  { icon: Workflow, title: "System design", text: "Thinking through architecture, integrations, data flow and long-term maintainability." },
  { icon: ShieldCheck, title: "Quality & security", text: "Considering validation, access control, testing and operational risks throughout delivery." },
];

const principles = [
  ["Understand the problem", "Start with users, constraints and the outcome the system needs to support."],
  ["Design the system", "Choose an architecture and tools that fit the problem, not the other way around."],
  ["Build in clear steps", "Develop in small, reviewable increments while preserving working functionality."],
  ["Verify and improve", "Test assumptions, document decisions and address risks before calling work complete."],
];

export default function HomePage() {
  return (
    <>
      <section className="hero-v2 section-shell">
        <div className="hero-v2-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> ASIMWE MANYUSI ALPHONCE · TANZANIA</p>
          <h1>Software engineer.<br /><em>Product-minded</em><br />problem solver.</h1>
          <p className="hero-v2-lead">I design and build digital products, web applications and software systems — from the first problem definition to implementation.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/work/">Explore projects <ArrowUpRight size={17} /></Link>
            <Link className="text-link" href="/contact/">Get in touch <ArrowRight size={16} /></Link>
          </div>
          <div className="hero-v2-proof">
            <span>FULL-STACK ENGINEERING</span><i /> <span>PRODUCT DEVELOPMENT</span><i /> <span>SYSTEMS THINKING</span>
          </div>
        </div>
        <div className="profile-stage" aria-label="Portrait photograph of Asimwe Manyusi Alphonce">
          <div className="profile-frame">
            <div className="profile-image-wrap"><Image src="/images/PXL_20261204_090106957.PORTRAIT.jpg" alt="Asimwe Manyusi Alphonce" fill priority sizes="(max-width: 720px) 90vw, 420px" className="profile-image" /></div>
            <div className="profile-frame-caption"><span>ASIMWE MANYUSI ALPHONCE</span><span>FULL-STACK ENGINEER</span></div>
          </div>
          <div className="profile-index">01 / PROFILE</div>
          <div className="profile-accent" />
        </div>
        <a className="hero-scroll" href="#selected-work"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
      </section>

      <section className="work-section section-shell" id="selected-work">
        <div className="section-heading">
          <div><p className="eyebrow">SELECTED PROJECTS</p><h2>Work built around<br /><em>real problems.</em></h2></div>
          <div className="section-heading-aside"><p>A selection of applications, product explorations and architecture work. Each case study explains the context, my contribution and what is currently complete.</p><Link className="text-link" href="/work/">Browse all projects <ArrowUpRight size={16} /></Link></div>
        </div>
        <div className="project-grid">{projects.slice(0, 3).map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
      </section>

      <section className="discipline-section">
        <div className="section-shell">
          <div className="section-heading discipline-heading">
            <div><p className="eyebrow">WHAT I WORK ON</p><h2>Across the product<br /><em>and the system.</em></h2></div>
            <p className="section-heading-aside-text">I work across connected parts of software delivery, with attention to how the experience, application logic and underlying system fit together.</p>
          </div>
          <div className="discipline-grid">
            {disciplines.map(({ icon: Icon, title, text }, index) => (
              <article className="discipline-card" key={title}>
                <div className="discipline-card-top"><span>0{index + 1}</span><Icon size={21} strokeWidth={1.5} /></div>
                <h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
          <Link className="text-link discipline-link" href="/capabilities/">Explore capabilities <ArrowUpRight size={16} /></Link>
        </div>
      </section>

      <section className="about-preview section-shell">
        <div className="about-photo-slot">
          <div className="about-working-image-wrap"><Image src="/images/PXL_20261001_062633683.NIGHT~2.jpg" alt="Asimwe working at a laptop" fill sizes="(max-width: 720px) 90vw, 360px" className="about-working-image" /></div>
          <span className="about-photo-index">02 / BEHIND THE WORK</span>
        </div>
        <div className="about-preview-copy">
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <h2>I care about how software works — and <em>who it works for.</em></h2>
          <p>I am a Tanzania-based Full-Stack Engineer interested in software engineering, product development and system architecture. I enjoy understanding complex problems and shaping practical digital solutions with care for usability, security and maintainability.</p>
          <p>My approach is grounded in understanding first, making deliberate technical decisions, and verifying the result rather than assuming it works.</p>
          <Link className="text-link" href="/about/">More about my background <ArrowUpRight size={16} /></Link>
        </div>
      </section>

      <section className="process-section">
        <div className="section-shell">
          <div className="section-heading">
            <div><p className="eyebrow">HOW I APPROACH ENGINEERING</p><h2>Think clearly.<br /><em>Build deliberately.</em></h2></div>
            <p className="section-heading-aside-text">A practical workflow keeps the work understandable, testable and aligned with the original problem.</p>
          </div>
          <div className="process-list">
            {principles.map(([title, text], index) => <article className="process-row" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
          <Link className="text-link process-link" href="/engineering/">Read my engineering approach <ArrowUpRight size={16} /></Link>
        </div>
      </section>

      <section className="connect-section section-shell">
        <div><p className="eyebrow">HAVE A PROJECT OR AN IDEA?</p><h2>Let’s make the<br /><em>next thing useful.</em></h2></div>
        <div className="connect-copy"><p>I’m open to meaningful conversations around software projects, product ideas and engineering collaboration.</p><Link className="button button-primary" href="/contact/">Start a conversation <ArrowUpRight size={17} /></Link><div className="connect-links"><a href="https://github.com/manyusialphonce" target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a><a href="mailto:manyusialphonce2002@gmail.com"><Mail size={16} /> Email</a></div></div>
      </section>
    </>
  );
}

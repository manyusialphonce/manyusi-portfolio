import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, MoveUpRight } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/projects";

export default function HomePage() {
  return (
    <>
      <section className="hero section-shell">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> FULL-STACK ENGINEER · PRODUCT BUILDER · SYSTEMS THINKER</p>
          <h1>I build digital<br />products with <em>purpose</em><br />and precision<span className="hero-period">.</span></h1>
          <p className="hero-intro">I turn complex ideas into practical, reliable and thoughtfully engineered software.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/work/">Explore my work <ArrowUpRight size={17} /></Link>
            <Link className="text-link" href="/contact/">Let’s talk <MoveUpRight size={16} /></Link>
          </div>
        </div>
        <div className="hero-visual" role="img" aria-label="Abstract geometric illustration representing connected systems">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-orbit orbit-three" />
          <div className="visual-core"><span>AM</span><i /></div>
          <span className="visual-node node-a" />
          <span className="visual-node node-b" />
          <span className="visual-node node-c" />
          <span className="visual-coordinate coordinate-a">06° 48′ S</span>
          <span className="visual-coordinate coordinate-b">TANZANIA · 2026</span>
          <span className="visual-side-note">IDEAS INTO SYSTEMS</span>
        </div>
        <div className="hero-bottomline">
          <span>BASED IN TANZANIA · BUILDING FOR THE WORLD</span>
          <a href="#selected-work">SCROLL TO EXPLORE <ArrowDownRight size={15} /></a>
        </div>
      </section>

      <section className="work-section section-shell" id="selected-work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">SELECTED WORK</p>
            <h2>Thought made <em>tangible.</em></h2>
          </div>
          <Link className="text-link section-view-all" href="/work/">View all projects <ArrowUpRight size={16} /></Link>
        </div>
        <div className="project-grid">
          {projects.slice(0, 3).map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>

      <section className="intro-section">
        <div className="section-shell intro-grid">
          <p className="eyebrow">A LITTLE ABOUT HOW I WORK</p>
          <div>
            <h2>Good software is more than code. It is <em>clarity, craft</em> and care for the people using it.</h2>
            <p className="intro-copy">I work across product thinking, interface development and backend systems — connecting the details so that the whole experience feels considered, useful and dependable.</p>
            <Link className="text-link" href="/about/">More about me <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
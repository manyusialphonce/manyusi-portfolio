import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: "The background, working principles and interests of Asimwe Manyusi Alphonce, a Tanzania-based Full-Stack Engineer.",
};

const focus = [
  ["Software engineering", "Building applications with attention to maintainability, security, performance and the people who depend on them."],
  ["Product development", "Connecting user needs, product requirements and implementation decisions into a useful end-to-end experience."],
  ["Systems architecture", "Understanding boundaries, data, integrations and trade-offs before complexity becomes difficult to change."],
];

export default function AboutPage() {
  return (
    <div className="page-shell section-shell">
      <div className="page-intro">
        <p className="eyebrow">ABOUT ASIMWE</p>
        <h1>Engineer by practice.<br /><em>Builder</em> by curiosity.</h1>
        <p>I am Asimwe Manyusi Alphonce, a Tanzania-based Full-Stack Engineer focused on building practical digital products and reliable software systems.</p>
      </div>
      <div className="about-preview about-page-profile">
        <div className="about-photo-slot">
          <div className="about-profile-image-wrap"><Image src="/images/PXL_20261204_090106957.PORTRAIT.jpg" alt="Portrait of Asimwe Manyusi Alphonce" fill sizes="(max-width: 720px) 90vw, 360px" className="about-profile-image" /></div>
          <span className="about-photo-index">ASIMWE MANYUSI ALPHONCE</span>
        </div>
        <div className="about-preview-copy">
          <p className="eyebrow">MY PERSPECTIVE</p>
          <h2>I care about how software works — and <em>who it works for.</em></h2>
          <p>My work sits across frontend experiences, backend services and system architecture. I enjoy taking a problem, understanding the constraints around it and shaping a solution that is useful, understandable and technically responsible.</p>
          <p>I value clear reasoning, thoughtful trade-offs, security, maintainability and continuous learning. I would rather make a system easier to understand and operate than add complexity for its own sake.</p>
          <p>Technology is only part of the work. The outcome should make sense to the people using it, the people maintaining it and the organisation relying on it.</p>
        </div>
      </div>
      <div className="prose-layout">
        <p className="eyebrow">AREAS OF FOCUS</p>
        <div className="prose-content">
          {focus.map(([title, description]) => <section className="about-focus-item" key={title}><h2>{title}</h2><p>{description}</p></section>)}
          <h2>What guides my work</h2>
          <ul>
            <li><strong>Understand before implementing.</strong> Make the problem, users and constraints clear.</li>
            <li><strong>Respect existing work.</strong> Audit before changing and preserve functionality that already works.</li>
            <li><strong>Prefer clarity.</strong> Keep architecture, code and decisions understandable.</li>
            <li><strong>Verify the result.</strong> Test assumptions and communicate limitations honestly.</li>
          </ul>
          <div className="prose-cta"><Link className="text-link" href="/engineering/">Explore my engineering approach <ArrowUpRight size={16} /></Link></div>
        </div>
      </div>
    </div>
  );
}

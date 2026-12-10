import type { Metadata } from "next";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Asimwe Manyusi Alphonce about software, product engineering and collaboration.",
};

export default function ContactPage() {
  return (
    <div className="page-shell section-shell contact-page">
      <div className="page-intro">
        <p className="eyebrow">CONTACT</p>
        <h1>Have something<br /><em>meaningful</em> in mind?</h1>
        <p>I am open to thoughtful conversations about software projects, product ideas, engineering collaboration and opportunities to build useful things.</p>
      </div>
      <a className="contact-email" href="mailto:hello@manyusitech.co.tz">hello@manyusitech.co.tz <ArrowUpRight size={24} /></a>
      <div className="contact-links">
        <a href="https://github.com/manyusialphonce" target="_blank" rel="noreferrer"><Github size={19} /> GitHub <ArrowUpRight size={15} /></a>
        <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={19} /> LinkedIn <ArrowUpRight size={15} /></a>
        <a href="mailto:hello@manyusitech.co.tz"><Mail size={19} /> Email <ArrowUpRight size={15} /></a>
      </div>
      <p className="contact-note">Based in Tanzania · Open to remote collaboration</p>
    </div>
  );
}
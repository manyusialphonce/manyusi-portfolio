import type { Metadata } from "next";
import { BookOpen, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Writing",
  description: "Technical writing, research notes and ideas from Asimwe Manyusi Alphonce.",
};

export default function WritingPage() {
  return (
    <div className="page-shell section-shell">
      <div className="page-intro">
        <p className="eyebrow">NOTES & PERSPECTIVES</p>
        <h1>Thinking out<br /><em>loud.</em></h1>
        <p>A space for technical explanations, research notes and lessons from building software. New writing will be published here as it is ready.</p>
      </div>
      <div className="writing-empty">
        <span className="writing-icon"><BookOpen size={24} strokeWidth={1.4} /></span>
        <h2>Good ideas deserve careful writing.</h2>
        <p>There are no published articles here yet. I am working towards useful, detailed writing rather than publishing for volume.</p>
        <a className="text-link" href="https://github.com/manyusialphonce" target="_blank" rel="noreferrer">Follow the work on GitHub <ArrowUpRight size={16} /></a>
      </div>
    </div>
  );
}
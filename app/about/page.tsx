import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: "About Asimwe Manyusi Alphonce, a Tanzania-based Full-Stack Engineer and product builder.",
};

export default function AboutPage() {
  return (
    <div className="page-shell section-shell">
      <div className="page-intro">
        <p className="eyebrow">THE PERSON BEHIND THE PRODUCTS</p>
        <h1>Curious by nature.<br /><em>Intentional</em> by design.</h1>
        <p>I am Asimwe Manyusi Alphonce — a Tanzania-based Full-Stack Engineer, Product Builder and Systems Thinker.</p>
      </div>
      <div className="prose-layout">
        <p className="eyebrow">MY PERSPECTIVE</p>
        <div className="prose-content">
          <h2>I care about building things that are useful, understandable and built to last.</h2>
          <p>My work sits at the intersection of software engineering and product thinking. I enjoy taking an idea, understanding the problem behind it, and shaping a digital solution that is practical for the people who will use it.</p>
          <p>I move across frontend experiences, backend services and system architecture. That breadth helps me think about the full product: not only how it looks, but how it behaves, how its parts connect and how it can evolve responsibly.</p>
          <p>I value clear reasoning, thoughtful trade-offs, security, maintainability and continuous learning. I would rather make a system understandable and dependable than add complexity for its own sake.</p>
          <h2>What guides the work</h2>
          <ul>
            <li><strong>Purpose before technology.</strong> Start with the real problem and choose tools that serve it.</li>
            <li><strong>Clarity over cleverness.</strong> Make systems and decisions easier to understand.</li>
            <li><strong>Quality as a practice.</strong> Test, verify, document and improve continuously.</li>
            <li><strong>Build with people in mind.</strong> Technology matters when it makes something better for someone.</li>
          </ul>
          <div className="prose-cta"><Link className="text-link" href="/engineering/">Explore my engineering approach <ArrowUpRight size={16} /></Link></div>
        </div>
      </div>
    </div>
  );
}
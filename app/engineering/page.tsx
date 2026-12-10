import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Engineering",
  description: "Engineering principles, system design and development practices.",
};

const principles = [
  ["Understand the problem", "Clarify users, constraints, risks and success criteria before choosing an implementation."],
  ["Respect the existing system", "Audit architecture and current behaviour before changing code. Preserve working functionality."],
  ["Design for change", "Prefer clear boundaries, explicit contracts and modular components over accidental complexity."],
  ["Build security in", "Treat validation, access control, secrets, privacy and abuse cases as engineering requirements."],
  ["Verify with evidence", "Use automated tests, manual checks and observable outcomes. Distinguish what works from what is assumed."],
  ["Document the decisions", "Explain important trade-offs, setup steps, limitations and operational expectations."]
];

export default function EngineeringPage() {
  return (
    <div className="page-shell section-shell">
      <div className="page-intro">
        <p className="eyebrow">ENGINEERING PRACTICE</p>
        <h1>Thoughtful systems.<br /><em>Reliable</em> software.</h1>
        <p>Good engineering is a sequence of deliberate decisions — from understanding the problem to verifying the result.</p>
      </div>
      <div className="principle-list">
        {principles.map(([title, description]) => (
          <article className="principle-row" key={title}>
            <h2>{title}</h2><p>{description}</p>
          </article>
        ))}
      </div>
      <div className="method-block">
        <p className="eyebrow">A PRACTICAL DELIVERY CYCLE</p>
        <h2>Understand → Audit → Plan → Implement → Test → Verify → Harden → Document</h2>
        <p>The sequence is a working discipline, not a rigid ceremony. The depth of each step depends on the system, its risks and the people relying on it.</p>
        <Link className="text-link" href="/work/">See the work in practice <ArrowUpRight size={16} /></Link>
      </div>
    </div>
  );
}
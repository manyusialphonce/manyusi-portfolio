import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Capabilities",
  description: "Software engineering capabilities across frontend, backend, data, architecture and delivery.",
};

const groups = [
  { title: "Frontend engineering", intro: "Interfaces that are clear, responsive and accessible.", items: ["React", "Next.js", "TypeScript", "HTML & CSS", "Responsive UI", "Accessibility"] },
  { title: "Backend engineering", intro: "Application services, APIs and domain logic.", items: ["Java", "Spring Boot", "Node.js", "Express", "REST API design", "Authentication & authorisation"] },
  { title: "Data & persistence", intro: "Structured data models and reliable persistence.", items: ["PostgreSQL", "MySQL", "SQLite", "Prisma", "Database design", "Migrations"] },
  { title: "Systems & delivery", intro: "The foundations that help software run and evolve.", items: ["Modular architecture", "Docker", "Git & GitHub", "CI workflows", "Cloudflare", "Technical documentation"] },
  { title: "Product & problem solving", intro: "Connecting engineering decisions to product outcomes.", items: ["Product discovery", "System analysis", "Technical research", "Prototyping", "Testing strategy", "Engineering trade-offs"] },
  { title: "AI-assisted development", intro: "Using modern tools while keeping engineering judgement in control.", items: ["AI coding workflows", "Prompt design", "Code review support", "Automation concepts", "Human verification", "Responsible adoption"] }
];

export default function CapabilitiesPage() {
  return (
    <div className="page-shell section-shell">
      <div className="page-intro">
        <p className="eyebrow">CAPABILITIES</p>
        <h1>Across the stack.<br /><em>Beyond</em> the code.</h1>
        <p>A practical view of the areas I work across. The tools are part of the craft; understanding the problem and making sound decisions matter just as much.</p>
      </div>
      <div className="capability-grid">
        {groups.map((group) => (
          <article className="capability-card" key={group.title}>
            <h2>{group.title}</h2><p>{group.intro}</p>
            <div className="tag-list">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
          </article>
        ))}
      </div>
      <p className="capability-note">Capabilities reflect areas of practice and project experience; they should not be read as a claim of equal depth or certification in every listed technology.</p>
    </div>
  );
}
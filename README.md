# Asimwe Manyusi Alphonce — Portfolio

A static-first personal portfolio for **Asimwe Manyusi Alphonce**, Full-Stack Engineer · Product Builder · Systems Thinker.

The site is designed as a premium editorial portfolio: concise homepage, dedicated content routes, accessible light/dark themes, and project case studies grounded in verifiable repository evidence.

## Product principles

- Clear engineering communication over marketing claims.
- Curated homepage; detailed material lives on dedicated routes.
- Responsive, keyboard-accessible, reduced-motion-aware interface.
- No database, authentication, analytics dependency, or dedicated backend.
- No fabricated clients, user counts, performance metrics, or production claims.
- Project status and limitations are stated transparently.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Static export
- CSS custom properties for light/dark themes
- Lucide React icons

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Curated homepage |
| `/work` | Project archive |
| `/work/[slug]` | Project case studies |
| `/engineering` | Engineering principles and practices |
| `/about` | Professional profile |
| `/capabilities` | Technical capabilities |
| `/writing` | Writing and research |
| `/contact` | Contact information |
| `/cv` | CV availability |
 
## Local development

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

The static output is generated in `out/`.

## Deployment

The project is designed for static hosting. Build with `npm run build` and publish the generated `out/` directory. Hosting configuration is intentionally provider-neutral.

## Content integrity

Project descriptions distinguish repository evidence from independently verified runtime behaviour. A repository or passing CI workflow is not proof that every feature is deployed or production-ready. Private projects are represented only at a high level; no source code, credentials, private records, or confidential implementation details are published.

## Current verification status

The initial implementation is committed to GitHub. Local package installation, browser testing, accessibility automation, and deployment verification must still be run in a real Node.js environment before calling the site production-verified.

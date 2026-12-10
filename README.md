# Asimwe Manyusi Alphonce — Portfolio

A static-first personal portfolio for **Asimwe Manyusi Alphonce**, Full-Stack Engineer · Product Builder · Systems Thinker.

The site uses a restrained editorial visual system, a curated homepage, dedicated project case studies, accessible light/dark themes and content grounded in repository evidence.

## Principles

- Keep the homepage focused; put detailed material on dedicated routes.
- Build responsive layouts with keyboard access and reduced-motion support.
- Avoid a database, authentication system, analytics dependency or dedicated backend.
- Do not invent clients, metrics, deployments, qualifications or production claims.
- State project maturity and known limitations clearly.

## Stack

- Next.js App Router and TypeScript
- React
- Static export
- Custom CSS design system with CSS variables
- Lucide React icons

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Curated homepage |
| `/work/` | Project archive |
| `/work/[slug]/` | Individual case studies |
| `/engineering/` | Engineering principles and delivery approach |
| `/about/` | Professional profile |
| `/capabilities/` | Technical capabilities |
| `/writing/` | Writing and research |
| `/contact/` | Contact details |
| `/cv/` | CV availability |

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

Build with `npm run build` and publish the generated `out/` directory to a static host. Set `NEXT_PUBLIC_SITE_URL` to the final canonical origin before deployment so metadata, sitemap and robots references use the real domain.

## Content integrity

Project descriptions distinguish repository evidence from independently verified runtime behaviour. A passing CI workflow is not proof that every feature is deployed or production-ready. Private projects are excluded from the public showcase unless explicitly approved. No source code, credentials, private records or confidential implementation details are published.

The CV route is intentionally marked pending until a current, user-approved CV is supplied. Writing is also marked as unpublished rather than filled with invented articles.

## Verification status

Source files have been committed to GitHub. Package installation, lint, TypeScript checks, production build, browser testing, accessibility automation and deployment have not yet been executed in a real Node.js environment. Do not treat the site as production-verified until those checks pass.

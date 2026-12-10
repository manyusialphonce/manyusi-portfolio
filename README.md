# Asimwe Manyusi Alphonce — Portfolio

A static-first personal portfolio for **Asimwe Manyusi Alphonce**, Full-Stack Engineer · Product Builder · Systems Thinker.

The site uses an editorial portfolio layout, a profile-led homepage, dedicated project case studies, capability and engineering sections, accessible light/dark themes and content grounded in repository evidence. Portrait and working-photo placements are reserved in the layout; the supplied photographs will be added as optimised local assets in a subsequent content pass.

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

Requirements: Node.js 22.13+ or 24 and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Quality checks

```bash
npm run typecheck
npm run lint
npm audit --audit-level=high
npm run build
npm run verify:static
```

The static output is generated in `out/`.

## Deployment

The site is configured for **Cloudflare Workers Static Assets**. Run `npm run build` to generate `out/`, then `npx wrangler deploy` to publish the static files using `wrangler.jsonc`. See [DEPLOYMENT.md](./DEPLOYMENT.md) for the existing Workers Builds configuration.

Set `NEXT_PUBLIC_SITE_URL` to the final public HTTPS origin before deployment so metadata, sitemap and robots references use the real domain.

## Content integrity

Project descriptions distinguish repository evidence from independently verified runtime behaviour. A passing CI workflow is not proof that every feature is deployed or production-ready. Private projects are excluded from the public showcase unless explicitly approved. No source code, credentials, private records or confidential implementation details are published.

The CV route is intentionally marked pending until a current, user-approved CV is supplied. Writing is also marked as unpublished rather than filled with invented articles.

## Verification status

The latest GitHub Actions run passed dependency installation, TypeScript checking, ESLint and the Next.js production static build. npm reported **zero known dependency vulnerabilities** at that run. The build generated the static routes, including all six project case studies.

Automated exported-route and local-link checks are included in CI. Manual browser testing across target screen sizes, accessibility automation and deployment checks remain outstanding. Do not treat the site as fully production-verified until those checks are completed.

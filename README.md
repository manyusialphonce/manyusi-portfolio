# Asimwe Manyusi Alphonce | Portfolio

A static-first personal portfolio for **Asimwe Manyusi Alphonce**, Full-Stack Engineer · Product Builder · Systems Thinker.

The site uses an editorial portfolio layout, a profile-led homepage, dedicated project case studies, capability and engineering sections, accessible light/dark themes and content grounded in repository evidence. The homepage currently uses local portrait and working photographs from the supplied image set. Additional project screenshots and supporting media can be added in a later content pass.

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

The site is deployed through **Cloudflare Pages** from the `main` branch. The Next.js static export generates the `out/` directory, which Pages publishes. Set `NEXT_PUBLIC_SITE_URL=https://manyusialphonce.pages.dev` in the Pages production environment so metadata, sitemap and robots references use the intended public hostname. See [DEPLOYMENT.md](./DEPLOYMENT.md) for the active Pages configuration and the retained legacy Workers setup.

## Content integrity

Project descriptions distinguish repository evidence from independently verified runtime behaviour. A passing CI workflow is not proof that every feature is deployed or production-ready. Private projects are excluded from the public showcase unless explicitly approved. No source code, credentials, private records or confidential implementation details are published.

The CV route is intentionally marked pending until a current, user-approved CV is supplied. Writing is also marked as unpublished rather than filled with invented articles.

## Verification status

GitHub Actions has passed dependency installation, TypeScript checking, ESLint, the Next.js production static build and exported-route/local-link verification for the merged responsive update. Cloudflare Pages also reported a successful preview deployment. The legacy Cloudflare Workers build is a separate integration and has reported a failure on the responsive-update commit; it is not the active Pages deployment. npm reported **zero known dependency vulnerabilities** at the recorded audit run.

Automated exported-route and local-link checks are included in CI. Manual browser testing across target screen sizes, live production-route checks and accessibility automation remain outstanding. A successful Pages preview and passing CI do not by themselves prove that the production hostname, all assets and responsive layouts have been visually verified.

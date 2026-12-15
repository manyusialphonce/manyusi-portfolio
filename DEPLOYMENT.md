# Deployment | Cloudflare Pages

This project is a **Next.js static export**. It does not need a server runtime, database, Pages Functions or a dedicated backend.

## Active hosting: Cloudflare Pages

The portfolio is connected to the Cloudflare Pages project **manyusialphonce**. The intended production hostname is:

- `https://manyusialphonce.pages.dev`

The GitHub repository is connected to Pages. Keep the production branch set to `main`, root directory set to `/`, build command set to `npm run build`, and output directory set to `out`. Use Node.js 24 (the repository pins Node 24 through `.nvmrc`). The project uses Next.js static export, so no Pages Functions or backend runtime are required.

### Build settings

| Setting | Value |
| --- | --- |
| Repository | `manyusialphonce/manyusi-portfolio` |
| Production branch | `main` |
| Root directory | `/` |
| Framework preset | `Next.js (Static HTML Export)` |
| Build command | `npm run build` |
| Build output directory | `out` |
| Node.js | `24` |

### Canonical site URL

Set `NEXT_PUBLIC_SITE_URL=https://manyusialphonce.pages.dev` in the Cloudflare Pages production environment variables, then trigger a new production deployment. The source fallback uses the same hostname, but the explicit environment variable keeps metadata, sitemap and robots references aligned with the deployed domain. Configure the variable for preview deployments too if preview metadata should use the preview hostname; otherwise previews will intentionally retain the production canonical URL.

### Cache consistency

The published `public/_headers` file is copied into the static export as `out/_headers`. It applies these policies:

- HTML and other unversioned paths: `no-cache, no-store, must-revalidate`, so browsers revalidate the document rather than continuing to use stale HTML after a deployment.
- Next.js content-hashed files under `/_next/static/`: one-year immutable caching, because their filenames change when their contents change.
- Public images under `/images/`: one-day caching to limit stale image versions while retaining useful CDN/browser caching.

Do not add a blanket Cache Everything rule for the portfolio. If the Cloudflare account has custom Cache Rules or legacy Page Rules for this hostname, inspect them before changing anything; they can override the intended behavior. Cloudflare's standard static-asset caching should remain enabled.

## Legacy Cloudflare Workers configuration

The repository retains `wrangler.jsonc` for the previously configured Worker project `manyusi-portfolio`. It is not used by the active Pages deployment. Do not run `npx wrangler deploy` as part of the Pages deployment workflow. The legacy Worker can remain available until the Pages production deployment and all public routes have been independently verified. A failure in the legacy Workers Builds check is separate from a successful Pages deployment; inspect its Cloudflare build log before deciding whether to disable or remove that old integration.

## Verification checklist

- Open the production homepage and confirm CSS, fonts and images load.
- Inspect response headers: HTML should be no-store/no-cache; `/_next/static/*` should be immutable with a one-year max age.
- Test the main navigation, light/dark theme toggle and Work filters.
- Open all six project case studies directly, not only through homepage navigation.
- Check the Contact page and verify its mailto-based form clearly explains that it opens the visitor's email app rather than submitting to a server.
- Confirm `/robots.txt` and `/sitemap.xml` use the intended production hostname.
- Test a missing route and confirm the custom 404 page is served.
- Test narrow mobile, compact tablet and desktop widths.
- Verify the final `pages.dev` production hostname after the `main` deployment completes.

## Important

The site is static. Do not configure a database, API secrets, D1 binding, Pages Functions or an application backend for this portfolio. The contact action currently uses an email link; it is not a server-backed contact form.

GitHub Actions runs dependency, security, TypeScript, ESLint, static-build and exported-link checks. A passing CI run does not by itself verify the live Cloudflare deployment or visual behaviour on physical devices.

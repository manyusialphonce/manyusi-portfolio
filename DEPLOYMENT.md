# Deployment — Cloudflare Workers Static Assets

This project is a **Next.js static export**. It does not need a server runtime, database, Pages Functions or a dedicated backend.

The repository is configured for Cloudflare Workers Static Assets through `wrangler.jsonc`. The build produces the static site in `out/`; Wrangler uploads that directory as the Worker version's static assets.

## Cloudflare Workers Builds configuration

The existing Cloudflare project `manyusi-portfolio` is a Workers project. Keep using that project; do not create a second project just to host the same static site.

Use these build settings in Workers & Pages > manyusi-portfolio > Settings > Builds:

| Setting | Value |
| --- | --- |
| Repository | `manyusialphonce/manyusi-portfolio` |
| Production branch | `main` |
| Root directory | `/` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Preview builds | Optional |

Do not use `npx wrangler preview` as the deploy command. The Wrangler configuration declares `out/` as the static asset directory.

The repository pins Node.js 24 through `.nvmrc`. If Workers Builds does not detect that file, set `NODE_VERSION=24` in the build environment.

## First successful deployment

1. Commit and push the repository changes to `main`.
2. Open the existing `manyusi-portfolio` Worker in Cloudflare.
3. Confirm the build and deploy commands above.
4. Trigger a new deployment from the latest `main` commit.
5. In the Worker Settings > Domains & Routes area, ensure the `workers.dev` subdomain is enabled if you want the public `*.workers.dev` address.
6. Open the assigned URL and verify the homepage and nested routes.

## Canonical URL

After Cloudflare assigns the public URL, set `NEXT_PUBLIC_SITE_URL` to that exact HTTPS origin in the Workers Builds environment variables and redeploy. This ensures canonical metadata, sitemap and robots references use the deployed hostname.

## Verification checklist

- Open the homepage and confirm CSS, fonts and images load.
- Test the main navigation, light/dark theme toggle and Work filters.
- Open all six project case studies directly, not only through homepage navigation.
- Check the Contact link.
- Confirm `/robots.txt` and `/sitemap.xml` load.
- Test a missing route and confirm the custom 404 page is served.
- Test at narrow mobile and desktop widths.

## Important

The site is static. Do not configure a database, API secrets, D1 binding, Pages Functions or an application backend for this portfolio. The contact action currently uses an email link; it is not a server-backed contact form.

GitHub Actions separately runs dependency, security, TypeScript, ESLint, static-build and exported-link checks. A passing CI run does not by itself verify the live Cloudflare deployment.

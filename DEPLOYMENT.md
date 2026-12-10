# Deployment — Cloudflare Pages

This project is a **Next.js static export**. It does not need a server runtime, database, Pages Functions or Workers.

## Cloudflare Pages configuration

1. Open the Cloudflare dashboard and go to **Workers & Pages**.
2. Create an application and choose **Pages** / **Connect to Git**.
3. Authorise GitHub if prompted, then select `manyusialphonce/manyusi-portfolio`.
4. Use these build settings:

| Setting | Value |
| --- | --- |
| Project name | `manyusi-portfolio` (if available) |
| Production branch | `main` |
| Framework preset | Next.js (Static HTML Export), or configure manually |
| Build command | `npm run build` |
| Build output directory | `out` |
| Root directory | `/` |

5. Set the build environment variable `NEXT_PUBLIC_SITE_URL` to the exact production origin Cloudflare assigns, for example `https://manyusi-portfolio.pages.dev`. If Cloudflare assigns a different hostname, use that exact hostname instead.
6. Save and deploy.

The repository pins Node.js 24 through `.nvmrc`. If the Pages build environment does not detect that file, set `NODE_VERSION=24` in the Pages build environment variables.

## After the first deployment

- Open the production URL and verify the homepage, navigation, theme toggle, Work filters, all six case studies, contact link and 404 route.
- Test at narrow mobile width and desktop width.
- Confirm `/robots.txt` and `/sitemap.xml` load.
- Confirm the response includes the headers from `public/_headers`.
- Set the final production URL in `NEXT_PUBLIC_SITE_URL` if it was not known during the first build, then trigger a new deployment.
- Add a custom domain only if one is available and intended for this portfolio.

## Automatic deployments

Cloudflare Pages Git integration can deploy new commits pushed to `main` and create preview deployments for other branches. GitHub Actions separately runs dependency, security, TypeScript, ESLint, static-build and exported-link checks.

## Important

The site is static. Do not configure a Pages Functions binding, database or secrets for this portfolio. The contact action currently uses an email link; it is not a server-backed contact form.

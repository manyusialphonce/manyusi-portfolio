import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const outputDirectory = path.resolve("out");
const requiredRoutes = [
  "index.html",
  "work/index.html",
  "engineering/index.html",
  "about/index.html",
  "capabilities/index.html",
  "writing/index.html",
  "contact/index.html",
  "cv/index.html",
  "robots.txt",
  "sitemap.xml",
  "_headers",
];
const projectSlugs = [
  "api-pulse",
  "scamguard-tz",
  "elmkusoma",
  "tsmfip-platform",
  "tekora",
  "street-designer-auto",
];

function collectHtml(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return collectHtml(fullPath);
    return entry.isFile() && entry.name.endsWith(".html") ? [fullPath] : [];
  });
}

function resolveLocalPath(urlPath) {
  const cleanPath = decodeURIComponent(urlPath.split(/[?#]/, 1)[0] || "/");
  const relative = cleanPath.replace(/^\/+/, "");
  const candidates = cleanPath.endsWith("/")
    ? [path.join(outputDirectory, relative, "index.html")]
    : [
        path.join(outputDirectory, relative),
        path.join(outputDirectory, relative + ".html"),
        path.join(outputDirectory, relative, "index.html"),
      ];
  return candidates.find((candidate) => existsSync(candidate));
}

if (!existsSync(outputDirectory)) {
  throw new Error("Static output directory 'out/' does not exist. Run npm run build first.");
}

const missingRoutes = requiredRoutes.filter((route) => !existsSync(path.join(outputDirectory, route)));
for (const slug of projectSlugs) {
  const routeFile = path.join(outputDirectory, "work", slug, "index.html");
  if (!existsSync(routeFile)) missingRoutes.push(`work/${slug}/index.html`);
}

if (missingRoutes.length) {
  throw new Error(`Missing generated routes or hosting files:\n- ${missingRoutes.join("\n- ")}`);
}

const htmlFiles = collectHtml(outputDirectory);
const brokenLinks = [];

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  if (!/<title>[^<]+<\/title>/i.test(html)) {
    brokenLinks.push(`${path.relative(outputDirectory, file)}: missing document title`);
  }

  const attributes = html.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi);
  for (const match of attributes) {
    const value = match[1].trim();
    if (!value || value.startsWith("#") || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(value)) continue;
    if (!value.startsWith("/")) continue;
    if (!resolveLocalPath(value)) {
      brokenLinks.push(`${path.relative(outputDirectory, file)} -> ${value}`);
    }
  }
}

if (brokenLinks.length) {
  throw new Error(`Static output contains broken local references:\n- ${brokenLinks.join("\n- ")}`);
}

console.log(`Static smoke check passed: ${htmlFiles.length} HTML documents, ${requiredRoutes.length + projectSlugs.length} required route/hosting files, and all local href/src references resolve.`);

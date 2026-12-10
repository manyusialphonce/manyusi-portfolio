import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";

export const dynamic = "force-static";

const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://manyusi-portfolio.pages.dev").replace(/\/+$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/work", "/engineering", "/about", "/capabilities", "/writing", "/contact", "/cv"];
  return [
    ...routes.map((route) => ({
      url: `${base}${route}/`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.7,
    })),
    ...projects.map((project) => ({
      url: `${base}/work/${project.slug}/`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
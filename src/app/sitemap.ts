import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/**
 * Every public, indexable route on the site. Admin, API, private and 404
 * routes are handled by Next.js itself and must never be listed here.
 * URLs are built from `site.url` so the canonical domain stays in one place.
 */
const publicRoutes: {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly";
  images?: string[];
}[] = [
  {
    path: "",
    priority: 1,
    changeFrequency: "weekly",
    images: [`${site.url}/images/og-cover.jpg`, `${site.url}/images/hero-dashboard.jpg`],
  },
  {
    path: "/services",
    priority: 0.9,
    changeFrequency: "weekly",
    images: [`${site.url}/images/web-design.jpg`, `${site.url}/images/mobile-app.jpg`],
  },
  {
    path: "/projects",
    priority: 0.8,
    changeFrequency: "monthly",
    images: [`${site.url}/images/hero-devices.jpg`],
  },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.7, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const seen = new Set<string>();
  const lastModified = new Date();

  return publicRoutes
    .map((route) => ({
      ...route,
      url: route.path === "" ? `${site.url}/` : `${site.url}${route.path}`,
    }))
    // Guard against duplicate URLs if a route is ever added twice.
    .filter((route) => {
      if (seen.has(route.url)) return false;
      seen.add(route.url);
      return true;
    })
    .map((route) => ({
      url: route.url,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      ...(route.images ? { images: route.images } : {}),
    }));
}

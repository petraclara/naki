import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { routes } from "@/config/site";
import { absoluteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: routes.home, changeFrequency: "weekly", priority: 1 },
    { path: routes.services, changeFrequency: "monthly", priority: 0.9 },
    { path: routes.digitalCheckup, changeFrequency: "monthly", priority: 0.95 },
    { path: routes.work, changeFrequency: "monthly", priority: 0.85 },
    { path: routes.about, changeFrequency: "monthly", priority: 0.7 },
    { path: routes.contact, changeFrequency: "monthly", priority: 0.8 },
    { path: routes.insights, changeFrequency: "monthly", priority: 0.5 },
    { path: routes.privacy, changeFrequency: "yearly", priority: 0.2 },
    { path: routes.terms, changeFrequency: "yearly", priority: 0.2 },
  ];

  const projectRoutes = projects.map((project) => ({
    url: absoluteUrl(`${routes.work}/${project.slug}`),
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: absoluteUrl(route.path),
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...projectRoutes,
  ];
}

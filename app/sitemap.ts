import { MetadataRoute } from "next";
import { towns } from "@/lib/service-areas";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://hometown.cool";
  const lastModified = new Date();

  // Dynamically include every town page from the single source of truth
  const townPages = Object.keys(towns).map((slug) => ({
    url: `${base}/service-areas/${slug}`,
    lastModified,
    priority: 0.7,
    changeFrequency: "yearly" as const,
  }));

  return [
    { url: `${base}/`, lastModified, priority: 1.0, changeFrequency: "monthly" },
    { url: `${base}/services`, lastModified, priority: 0.9, changeFrequency: "monthly" },
    { url: `${base}/mass-save`, lastModified, priority: 0.85, changeFrequency: "yearly" },
    { url: `${base}/about`, lastModified, priority: 0.7, changeFrequency: "yearly" },
    { url: `${base}/contact`, lastModified, priority: 0.9, changeFrequency: "yearly" },
    { url: `${base}/reviews`, lastModified, priority: 0.6, changeFrequency: "monthly" },
    { url: `${base}/media`, lastModified, priority: 0.4, changeFrequency: "yearly" },
    { url: `${base}/service-areas`, lastModified, priority: 0.8, changeFrequency: "monthly" },
    ...townPages,
  ];
}

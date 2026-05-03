import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://agentica.studio";
  const lastModified = new Date();
  return [
    { url: `${base}/it`, lastModified, alternates: { languages: { it: `${base}/it`, en: `${base}/en` } } },
    { url: `${base}/en`, lastModified, alternates: { languages: { it: `${base}/it`, en: `${base}/en` } } },
  ];
}

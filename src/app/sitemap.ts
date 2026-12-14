import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getPosts } from "@/lib/posts";
import { SITE_UPDATED } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  return [
    { url: site.url, lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/projects`, lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}${site.resume}`, lastModified: SITE_UPDATED, changeFrequency: "yearly", priority: 0.5 },
    { url: `${site.url}/llms.txt`, lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.4 },
    { url: `${site.url}/llms-full.txt`, lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.4 },
    ...(posts.length > 0
      ? [
          { url: `${site.url}/writing`, lastModified: posts[0].date, changeFrequency: "weekly" as const, priority: 0.7 },
          ...posts.map((p) => ({
            url: `${site.url}/writing/${p.slug}`,
            lastModified: p.date,
            changeFrequency: "yearly" as const,
            priority: 0.6,
          })),
        ]
      : []),
  ];
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectArchive } from "@/components/projects";
import { projects, site } from "@/content/site";
import { alternatesFor, breadcrumbs, ids, ogImage, projectItemList, SITE_UPDATED, serializeJsonLd } from "@/lib/seo";

const title = "All projects";
const description = `Applied AI projects by ${site.fullName}: local LLM inference, RAG and search, coding agents, LoRA/QLoRA fine-tuning and AI apps, with source code and write-ups.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/projects"),
  openGraph: { type: "website", url: "/projects", title: `${title} — ${site.name}`, description, images: [ogImage] },
  twitter: { card: "summary_large_image", title: `${title} — ${site.name}`, description, images: [ogImage] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${site.url}/projects#page`,
      url: `${site.url}/projects`,
      name: `${title} — ${site.name}`,
      description,
      inLanguage: "en",
      isPartOf: { "@id": ids.website },
      about: { "@id": ids.person },
      author: { "@id": ids.person },
      dateModified: SITE_UPDATED,
      mainEntity: { "@id": `${site.url}/projects#list` },
    },
    breadcrumbs([{ name: "Projects", path: "/projects" }]),
    projectItemList(`${site.url}/projects#list`),
  ],
};

export default function Projects() {
  return (
    <div className="shell pt-8 pb-14 min-[921px]:pt-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <div className="section-head">
        <h1 className="display">
          All projects<span className="text-accent">.</span>
        </h1>
        <Link href="/#projects" className="text-link archive-switch">
          <ArrowLeft /> Selected<span className="sr-only"> projects</span>
        </Link>
      </div>
      <ProjectArchive projects={projects} />
    </div>
  );
}

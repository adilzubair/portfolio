import type { Metadata } from "next";
import { education, experience, projects, site, skills, type Project } from "@/content/site";

// Bump when the site content changes meaningfully. Feeds the sitemap and JSON-LD dateModified.
export const SITE_UPDATED = "2026-12-14";

export const ids = {
  person: `${site.url}/#person`,
  website: `${site.url}/#website`,
  profile: `${site.url}/#profile`,
  projects: `${site.url}/#projects`,
};

// Next replaces `alternates` wholesale (shallow merge), so every page that sets its own canonical must
// also repeat the AI-discoverable llms.txt link here.
export function alternatesFor(path: string): NonNullable<Metadata["alternates"]> {
  return { canonical: path, types: { "text/plain": "/llms.txt" } };
}

// Next replaces `openGraph`/`twitter` wholesale on pages that set their own, which drops the image from
// the root opengraph-image file convention, so those pages re-add it here. The hash query Next appends
// on the root page is only a cache-buster; the bare route resolves to the same image.
export const ogImage = {
  url: `${site.url}/opengraph-image`,
  width: 1200,
  height: 630,
  alt: `${site.name} — ${site.role}`,
};

// "Smart Cities 8(2), 51" -> "Smart Cities"
export function journalName(venue: string) {
  return venue.replace(/\s+\d+(\(\d+\))?(,\s*[\w-]+)?$/, "");
}

// Escapes "<" so data can never close the script tag.
export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function projectUrl(p: Project) {
  return `${site.url}/projects#project-${p.slug}`;
}

export function projectNode(p: Project) {
  return {
    "@type": "SoftwareSourceCode",
    "@id": `${projectUrl(p)}`,
    name: p.title,
    description: `${p.tagline} ${p.description}`,
    url: p.live ?? projectUrl(p),
    ...(p.live ? { sameAs: [p.live] } : {}),
    ...(p.repo ? { codeRepository: p.repo } : {}),
    keywords: p.stack.join(", "),
    author: { "@id": ids.person },
  };
}

export function projectItemList(id: string) {
  return {
    "@type": "ItemList",
    "@id": id,
    name: `Projects by ${site.name}`,
    numberOfItems: projects.length,
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: projectNode(p),
    })),
  };
}

export function breadcrumbs(trail: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: site.name, path: "/" }, ...trail].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${site.url}${c.path === "/" ? "" : c.path}`,
    })),
  };
}

export function personNode(description: string) {
  const current = experience[0];
  const place = {
    "@type": "Place",
    name: `${site.city}, United Arab Emirates`,
    address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "AE" },
  };
  return {
    "@type": "Person",
    "@id": ids.person,
    name: site.fullName,
    alternateName: [site.name, ...site.alternateNames],
    url: site.url,
    image: `${site.url}/opengraph-image`,
    email: `mailto:${site.email}`,
    jobTitle: site.role,
    description,
    worksFor: { "@type": "Organization", name: current.company },
    address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "AE" },
    homeLocation: place,
    hasOccupation: {
      "@type": "Occupation",
      name: site.role,
      occupationLocation: { "@type": "City", name: site.city, containedInPlace: { "@type": "Country", name: "United Arab Emirates" } },
      skills: skills.flatMap((s) => s.items).join(", "),
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: education.school,
      description: education.degree,
    },
    knowsAbout: skills.flatMap((s) => s.items),
    sameAs: site.socials.map((s) => s.href),
  };
}

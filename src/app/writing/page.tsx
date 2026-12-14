import type { Metadata } from "next";
import Link from "next/link";
import { alternatesFor, breadcrumbs, ids, ogImage, serializeJsonLd } from "@/lib/seo";
import { site } from "@/content/site";
import { formatDate, getPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes on inference, retrieval and building AI systems.",
  alternates: alternatesFor("/writing"),
  openGraph: {
    type: "website",
    url: "/writing",
    title: `Writing — ${site.name}`,
    description: "Notes on inference, retrieval and building AI systems.",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `Writing — ${site.name}`,
    description: "Notes on inference, retrieval and building AI systems.",
    images: [ogImage],
  },
};

export default function WritingIndex() {
  const posts = getPosts();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${site.url}/writing#blog`,
        url: `${site.url}/writing`,
        name: `Writing — ${site.name}`,
        description: "Notes on inference, retrieval and building AI systems.",
        inLanguage: "en",
        isPartOf: { "@id": ids.website },
        author: { "@id": ids.person },
        publisher: { "@id": ids.person },
        blogPost: posts.map((p) => ({
          "@type": "BlogPosting",
          headline: p.title,
          url: `${site.url}/writing/${p.slug}`,
          datePublished: p.date,
          author: { "@id": ids.person },
        })),
      },
      breadcrumbs([{ name: "Writing", path: "/writing" }]),
    ],
  };

  return (
    <div className="shell max-w-3xl! pt-10 pb-16 min-[921px]:pt-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <h1 className="display">Writing</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">
        Notes on inference, retrieval and building AI systems.
      </p>

      {posts.length === 0 ? (
        <p className="mt-16 text-muted">Nothing published yet.</p>
      ) : (
        <ul className="mt-16 divide-y divide-line border-y border-line">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/writing/${post.slug}`}
                className="group grid gap-1 py-6 sm:grid-cols-[9rem_1fr] sm:gap-8"
              >
                <time dateTime={post.date} className="font-mono text-xs leading-7 text-muted">
                  {formatDate(post.date)}
                </time>
                <div>
                  <h2 className="title transition-colors group-hover:text-accent">
                    {post.title}
                    {post.draft && <span className="ml-2 align-middle font-mono text-[11px] text-accent">draft</span>}
                  </h2>
                  {post.description && <p className="mt-1.5 text-muted">{post.description}</p>}
                  <p className="mt-2 font-mono text-xs text-faint">{post.readingMinutes} min read</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { site } from "@/content/site";
import { alternatesFor, breadcrumbs, ids, ogImage, serializeJsonLd } from "@/lib/seo";
import { formatDate, getAllPostSlugs, getPost } from "@/lib/posts";
import { ArrowLeft } from "lucide-react";
import { Tag } from "@/components/section";
import { BandwidthFloor, HalfFromByte, RowChooser } from "@/components/mynf-labs";
import "./mynf.css";

// Every post file is prerendered; drafts resolve to a 404 in production builds.
export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

async function loadPost(slug: string) {
  "use cache";
  return getPost(slug);
}

export async function generateMetadata({ params }: PageProps<"/writing/[slug]">): Promise<Metadata> {
  "use cache";
  const { slug } = await params;
  const post = await loadPost(slug);
  if (!post) return {};
  const url = `/writing/${slug}`;
  return {
    title: post.meta.title,
    description: post.meta.description,
    keywords: post.meta.tags,
    alternates: alternatesFor(url),
    openGraph: {
      type: "article",
      url,
      title: post.meta.title,
      description: post.meta.description,
      publishedTime: post.meta.date,
      modifiedTime: post.meta.date,
      authors: [site.fullName],
      tags: post.meta.tags,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: post.meta.title, description: post.meta.description, images: [ogImage] },
  };
}

export default function PostPage({ params }: PageProps<"/writing/[slug]">) {
  return (
    <article className="pb-12 pt-6 min-[921px]:pt-0">
      <Link
        href="/writing"
        className="group inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg"
      >
        <ArrowLeft className="transition-transform group-hover:-translate-x-0.5" />
        Writing
      </Link>
      <Suspense>
        <Post params={params} />
      </Suspense>
    </article>
  );
}

async function Post({ params }: { params: PageProps<"/writing/[slug]">["params"] }) {
  const { slug } = await params;
  const post = await loadPost(slug);
  if (!post) notFound();

  const isMynf = slug === "mynf";
  const pageUrl = `${site.url}/writing/${slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${pageUrl}#article`,
        headline: post.meta.title,
        description: post.meta.description,
        datePublished: post.meta.date,
        dateModified: post.meta.date,
        url: pageUrl,
        mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
        image: `${site.url}/opengraph-image`,
        inLanguage: "en",
        ...(post.meta.tags.length ? { keywords: post.meta.tags.join(", ") } : {}),
        author: { "@id": ids.person },
        publisher: { "@id": ids.person },
        isPartOf: { "@id": ids.website },
      },
      breadcrumbs([
        { name: "Writing", path: "/writing" },
        { name: post.meta.title, path: `/writing/${slug}` },
      ]),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <header className={isMynf ? "mt-5 border-t-4 border-fg pt-6" : "mt-10 border-b border-line pb-8"}>
        <p className="font-mono text-xs text-muted">
          <time dateTime={post.meta.date}>{formatDate(post.meta.date)}</time> · {post.meta.readingMinutes} min
          read
          {post.meta.draft && <span className="ml-2 text-accent">draft</span>}
        </p>
        <h1 className="mt-4 font-semibold tracking-[-0.05em] text-4xl leading-[1.1] text-balance sm:text-5xl">
          {post.meta.title}
        </h1>
        {!isMynf && post.meta.description && (
          <p className="mt-4 text-lg text-muted">{post.meta.description}</p>
        )}
        {!isMynf && post.meta.tags.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tags">
            {post.meta.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </ul>
        )}
      </header>
      {isMynf ? (
        <div className="mynf">
          {post.html.split(/<!-- lab:(calc|spec|half) -->/).map((part, index) => {
            if (part === "calc") return <BandwidthFloor key={part} />;
            if (part === "spec") return <RowChooser key={part} />;
            if (part === "half") return <HalfFromByte key={part} />;
            return <div key={index} dangerouslySetInnerHTML={{ __html: part }} />;
          })}
        </div>
      ) : (
        <div className="prose mt-10" dangerouslySetInnerHTML={{ __html: post.html }} />
      )}
    </>
  );
}

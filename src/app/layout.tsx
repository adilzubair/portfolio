import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { publications, site } from "@/content/site";
import { ids, personNode, projectItemList, SITE_UPDATED, serializeJsonLd, alternatesFor, journalName } from "@/lib/seo";
import { getPosts } from "@/lib/posts";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ThemeProvider } from "@/components/theme";
import "./globals.css";

const sans = localFont({
  src: "../../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  variable: "--font-body",
  weight: "100 900",
});
const mono = localFont({
  src: "../../node_modules/@fontsource/fragment-mono/files/fragment-mono-latin-400-normal.woff2",
  variable: "--font-code",
  weight: "400",
  preload: false,
});

const description = `${site.fullName} is an applied AI engineer in ${site.location} building production LLM systems — RAG, agentic workflows, fine-tuning (LoRA/QLoRA) — and serving models on GPU-backed Kubernetes.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role} in ${site.location}`,
    template: `%s — ${site.name}`,
  },
  description,
  applicationName: `${site.name} Portfolio`,
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  keywords: [
    site.name,
    site.fullName,
    ...site.alternateNames.slice(0, 11),
    "Applied AI Engineer",
    "AI Engineer Dubai",
    "AI Engineer Abu Dhabi",
    "LLM Engineer",
    "RAG",
    "LangGraph",
    "Agentic AI",
    "Fine-tuning",
    "QLoRA",
    "Kubernetes",
    "GPU",
    "Model serving",
    "FastAPI",
    "Python",
    "Go",
    "Dubai",
    "UAE",
  ],
  // Home inherits this; child pages set their own via alternatesFor().
  alternates: alternatesFor("/"),
  openGraph: {
    type: "website",
    url: "/",
    siteName: `${site.name}`,
    title: `${site.name} — ${site.role}`,
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: {
    icon: [
      { url: "/favicon/favicon.ico", sizes: "any" },
      { url: "/favicon/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: "/favicon/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  // Draw edge to edge, under the iPhone status bar; globals.css and the header pad by the safe-area insets.
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcfaf5" },
    { media: "(prefers-color-scheme: dark)", color: "#191916" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    personNode(description),
    {
      "@type": "ProfilePage",
      "@id": ids.profile,
      url: site.url,
      name: `${site.fullName} — ${site.role} in ${site.city}, United Arab Emirates`,
      description,
      inLanguage: "en",
      dateModified: SITE_UPDATED,
      isPartOf: { "@id": ids.website },
      about: { "@id": ids.person },
      mainEntity: { "@id": ids.person },
    },
    {
      "@type": "WebSite",
      "@id": ids.website,
      name: `${site.name}`,
      url: site.url,
      inLanguage: "en",
      author: { "@id": ids.person },
      publisher: { "@id": ids.person },
      about: { "@id": ids.person },
    },
    projectItemList(ids.projects),
    ...publications.map((pub) => ({
      "@type": "ScholarlyArticle",
      headline: pub.title,
      datePublished: pub.year,
      url: pub.href,
      sameAs: `https://doi.org/${pub.doi}`,
      isPartOf: { "@type": "Periodical", name: journalName(pub.venue) },
      author: pub.authors.map((a) => (a === pub.me ? { "@id": ids.person } : { "@type": "Person", name: a })),
    })),
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const showWriting = getPosts().length > 0;

  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${sans.variable} ${mono.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
          >
            Skip to content
          </a>
          <div className="notebook">
            <Header showWriting={showWriting} />
            <div className="flex min-w-0 flex-1 flex-col">
              <main id="main" className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
          </div>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

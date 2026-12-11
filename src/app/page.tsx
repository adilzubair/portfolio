import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, FileText, MapPin, Plus } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { CopyButton } from "@/components/copy-button";
import { LocalTime } from "@/components/motion";
import { ProjectGallery } from "@/components/projects";
import { SocialLinks } from "@/components/section";
import { achievements, education, experience, projects, publications, site, skills } from "@/content/site";
import { formatDate, getPosts } from "@/lib/posts";

function Introduction() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero-copy">
        <div className="location mono">
          <MapPin /> {site.city}, UAE <span className="separator">·</span>
          <LocalTime timeZone={site.timeZone} /> GST
        </div>
        <h1>
          Hi, I’m{" "}
          <span className="underlined">
            Adil<span className="text-[var(--orange)]">.</span>
            <svg viewBox="0 0 210 20" fill="none" preserveAspectRatio="none" aria-hidden>
              <path
                pathLength="1"
                strokeDasharray="1"
                d="M5 15 Q82 -1 202 8"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>
        <p className="intro">
          <strong>{site.role}.</strong> {site.headline}
        </p>
        {site.availability.open && <p className="mt-3 text-accent">{site.availability.label}</p>}
        <div className="flex flex-col items-start">
          <div className="actions">
            <a className="action" href="#projects">
              View projects <ArrowDown />
            </a>
            <a className="action outline-action" href={site.resume} target="_blank" rel="noopener">
              <FileText /> Résumé
            </a>
          </div>
          <SocialLinks />
        </div>
      </div>
      <Image
        className="portrait"
        src="/images/studio.webp"
        width={1402}
        height={1122}
        alt="Adil wearing headphones and working at his laptop"
        preload
        unoptimized
      />
    </section>
  );
}

function SelectedProjects() {
  return (
    <section className="block-section" id="projects">
      <div className="section-head">
        <h2 className="section-title">Selected projects</h2>
        <Link className="text-link" href="/projects">
          All projects <ArrowRight />
        </Link>
      </div>
      <ProjectGallery projects={projects} />
    </section>
  );
}

function Experience() {
  return (
    <section className="split block-section" id="experience">
      <aside>
        <h2 className="section-title">Experience</h2>
        <a className="text-link" href={site.resume} target="_blank" rel="noopener">
          View résumé <ArrowUpRight />
        </a>
      </aside>
      <div className="rows">
        {experience.map((role) => (
          <details key={role.company}>
            <summary>
              <span>
                <span className="role-title">{role.company}</span>
                <span className="caption">{role.title}</span>
              </span>
              <span className="role-dates mono">
                {role.start} – {role.end}
              </span>
              <Plus />
            </summary>
            <div className="pb-8 text-muted">
              <p className="mono mb-4">{role.location}</p>
              <ul className="list-disc space-y-2 pl-5 leading-relaxed marker:text-accent">
                {role.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="split block-section" id="about">
      <h2 className="section-title">About me</h2>
      <div>
        <div className="readable">
          {site.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="rows mt-9 border-y border-line pt-6">
          <details id="skills">
            <summary>
              <span className="role-title">Tools &amp; skills</span>
              <Plus />
            </summary>
            <dl className="grid gap-6 pb-8 sm:grid-cols-2">
              {skills.map(({ group, items }) => (
                <div key={group}>
                  <dt className="font-semibold">{group}</dt>
                  <dd className="caption">{items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </details>
          <details id="recognition">
            <summary>
              <span className="role-title">Education &amp; recognition</span>
              <Plus />
            </summary>
            <p className="font-semibold">{education.school}</p>
            <p className="caption">
              {education.degree} · {education.location} · {education.years}
            </p>
            <ul className="space-y-4 py-7">
              {achievements.map((item) => (
                <li key={item.title}>
                  {item.title} {item.year && <span className="mono text-muted">{item.year}</span>}
                  <span className="caption">{item.detail}</span>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </section>
  );
}

function Publications() {
  return (
    <section className="split block-section" id="publications">
      <h2 className="section-title">Research</h2>
      <ul className="rows">
        {publications.map((paper) => (
          <li key={paper.doi}>
            <a href={paper.href} target="_blank" rel="noreferrer" className="row-link">
              <div>
                <p className="mono mb-3 text-muted">
                  {paper.venue} · {paper.year}
                </p>
                <h3 className="role-title">{paper.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {paper.authors.map((name, index) => (
                    <span key={name}>
                      {index > 0 && ", "}
                      {name === paper.me ? <strong>{name}</strong> : name}
                    </span>
                  ))}
                </p>
              </div>
              <ArrowUpRight />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Writing() {
  const posts = getPosts();
  if (!posts.length) return null;
  return (
    <section className="split block-section" id="writing">
      <aside>
        <h2 className="section-title">Writing</h2>
        <Link className="text-link" href="/writing">
          All writing <ArrowRight />
        </Link>
      </aside>
      <ul className="rows">
        {posts.slice(0, 3).map((post) => (
          <li key={post.slug}>
            <Link className="row-link" href={"/writing/" + post.slug}>
              <div>
                <p className="mono mb-3 text-muted">
                  {formatDate(post.date)} · {post.readingMinutes} min read {post.draft && "· Draft"}
                </p>
                <h3 className="title">{post.title}</h3>
              </div>
              <ArrowRight />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Home() {
  return (
    <div className="shell">
      <Introduction />
      <SelectedProjects />
      <Experience />
      <About />
      <Writing />
      <Publications />
      <section id="contact" className="block-section grid gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="section-title">
            Get in touch<span className="text-[var(--orange)]">.</span>
          </h2>
          <p className="readable mt-5 mb-6 max-w-sm">
            Have a project in mind or a question about my work? Send me a message.
          </p>
          <div className="inline-flex items-center gap-2">
            <a href={"mailto:" + site.email} className="font-mono text-sm hover:text-accent">
              {site.email}
            </a>
            <CopyButton email={site.email} />
          </div>
          <div className="mt-4 -ml-3">
            <SocialLinks />
          </div>
        </div>
        <ContactForm />
      </section>
    </div>
  );
}

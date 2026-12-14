"use client";

import Link from "next/link";
import { useEffect, useState, ViewTransition } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import type { Project } from "@/content/site";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./ui/dialog";
import { CopyButton } from "./copy-button";
import { GitHub } from "./icons";
import { Tag } from "./section";

// Keep existing portfolio bookmarks valid, including projects now listed only in the archive.
export function ProjectGallery({ projects, results }: { projects: Project[]; results?: Project[] }) {
  const [selected, setSelected] = useState("");
  const archive = results !== undefined;
  const visible = results ?? projects.filter((project) => project.featured);

  useEffect(() => {
    function readLocation(event?: Event) {
      const project = projects.find((item) => window.location.hash === "#project-" + item.slug);
      setSelected(project?.slug ?? "");
      if (!event && project && !archive && !project.featured) {
        document.getElementById("projects")?.scrollIntoView({ behavior: "instant" });
      }
    }
    readLocation();
    window.addEventListener("hashchange", readLocation);
    window.addEventListener("popstate", readLocation);
    return () => {
      window.removeEventListener("hashchange", readLocation);
      window.removeEventListener("popstate", readLocation);
    };
  }, [projects, archive]);

  function toggle(project: Project, open: boolean) {
    if (open) {
      window.history.pushState({ preview: project.slug }, "", "#project-" + project.slug);
      setSelected(project.slug);
    } else if (window.history.state?.preview === project.slug) {
      window.history.back();
    } else {
      // A shared link can be the first entry in this tab. Closing it must stay on the site.
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
      setSelected("");
    }
  }

  const hiddenSelection = projects.find((item) => item.slug === selected && !visible.includes(item));
  return (
    <>
      <ul className={archive ? "project-grid archive-grid" : "project-grid"}>
        {visible.map((project) => {
          const spotlight = archive && project.slug === "mynf";
          return (
            <ViewTransition
              key={project.slug}
              name={"project-" + project.slug}
              default="none"
              share="project-morph"
            >
              <li id={"project-" + project.slug} className={spotlight ? "spotlight" : undefined}>
                <Dialog open={selected === project.slug} onOpenChange={(open) => toggle(project, open)}>
                  <div className="project-card" data-topic={project.topic}>
                    <div className="card-copy">
                      <h3 className="project-heading">
                        <Image
                          src={`/pixels/${project.icon}.png`}
                          className="project-icon"
                          width={40}
                          height={40}
                          alt=""
                          unoptimized
                        />
                        <DialogTrigger
                          className="project-name"
                          aria-label={project.title + " — View details"}
                        >
                          {project.title}
                        </DialogTrigger>
                        <ArrowRight className="project-arrow" />
                      </h3>
                      <p className="caption">{project.tagline}</p>
                      <div className="stack">
                        {project.stack.slice(0, 3).map((name) => (
                          <span key={name}>{name}</span>
                        ))}
                      </div>
                    </div>
                    {spotlight && project.evidence && <MynfResults href={project.evidence.href} />}
                  </div>
                  <ProjectDetails project={project} />
                </Dialog>
                {archive && <ProjectCrawlerCopy project={project} />}
              </li>
            </ViewTransition>
          );
        })}
      </ul>
      {hiddenSelection && (
        <Dialog open onOpenChange={(open) => toggle(hiddenSelection, open)}>
          <ProjectDetails project={hiddenSelection} />
        </Dialog>
      )}
    </>
  );
}

function MynfResults({ href }: { href: string }) {
  const runs = [
    { task: "Python", low: 153, high: 158 },
    { task: "Long prompt", low: 96, high: 113 },
    { task: "Prose", low: 84, high: 91 },
  ];
  return (
    <div className="decode">
      <p>M5 Pro · Warm decode (tok/s)</p>
      {runs.map(({ task, low, high }) => (
        <div key={task}>
          <span>{task}</span>
          <span className="track" aria-hidden>
            <span style={{ width: (high / 160) * 100 + "%" }}>
              <i style={{ width: (low / high) * 100 + "%" }} />
            </span>
          </span>
          <span>
            {low}–{high}
          </span>
        </div>
      ))}
      <Link className="text-link text-accent" href={href}>
        Read the interactive write-up <ArrowRight />
      </Link>
    </div>
  );
}

type Evidence = NonNullable<Project["evidence"]>;

function EvidenceLink({ evidence }: { evidence: Evidence }) {
  return evidence.href.startsWith("/") ? (
    <Link href={evidence.href} className="text-link text-accent">
      {evidence.label} <ArrowRight />
    </Link>
  ) : (
    <a href={evidence.href} className="text-link text-accent" target="_blank" rel="noreferrer">
      {evidence.label} <ArrowUpRight />
    </a>
  );
}

// The dialog only mounts after a click, so raw-HTML readers (crawlers, AI assistants) never see
// the details. `hidden` (display: none) keeps this out of the visual layout and the accessibility
// tree, so nothing is read twice, while it stays in the server-rendered markup. It uses the same
// Project fields as ProjectDetails, so the two should be updated together.
function ProjectCrawlerCopy({ project }: { project: Project }) {
  return (
    <article hidden>
      <h3>{project.title}</h3>
      {project.status && <p>{project.status}</p>}
      <p>{project.description}</p>
      {project.evidence && (
        <section>
          <h4>{project.evidence.title}</h4>
          <p>{project.evidence.detail}</p>
          <EvidenceLink evidence={project.evidence} />
        </section>
      )}
      <ul aria-label="Technologies">
        {project.stack.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
      <p>
        {project.live && <a href={project.live}>Visit site</a>}
        {project.repo && <a href={project.repo}>Source code</a>}
      </p>
    </article>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  return (
    <DialogContent>
      <DialogTitle className="section-title pr-20">{project.title}</DialogTitle>
      <div className="absolute top-3.5 right-14">
        <CopyButton />
      </div>
      {project.status && <p className="mono mt-3 text-accent">{project.status}</p>}
      <DialogDescription className="mt-5 leading-relaxed text-muted">{project.description}</DialogDescription>
      {project.evidence && (
        <div className="mt-6 border-t border-line pt-5">
          <h3 className="font-semibold">{project.evidence.title}</h3>
          <p className="mt-2 leading-relaxed text-muted">{project.evidence.detail}</p>
          <EvidenceLink evidence={project.evidence} />
        </div>
      )}
      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
        {project.stack.map((name) => (
          <Tag key={name}>{name}</Tag>
        ))}
      </ul>
      <div className="actions mt-9">
        {project.live && (
          <a href={project.live} target="_blank" rel="noreferrer" className="action">
            Visit site <ArrowUpRight />
          </a>
        )}
        {project.repo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className={project.live ? "action outline-action" : "action"}
          >
            <GitHub /> Source code
          </a>
        )}
      </div>
    </DialogContent>
  );
}

export function ProjectArchive({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("All");
  const topics = ["All", ...new Set(projects.map((project) => project.topic))];
  const filtered = projects.filter(
    (project) =>
      (topic === "All" || project.topic === topic) &&
      [project.title, project.tagline, project.topic, ...project.stack]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <div className="archive-tools">
        <div className="project-search">
          <Search className="text-muted" />
          <input
            aria-label="Search projects"
            placeholder="Search projects or technologies"
            className="min-w-0 flex-1 outline-none!"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && (
            <button className="icon-button" aria-label="Clear search" onClick={() => setQuery("")}>
              <X />
            </button>
          )}
          <span className="mono text-muted" role="status">
            {filtered.length}{" "}
            <span className="max-sm:sr-only">{filtered.length === 1 ? "project" : "projects"}</span>
          </span>
        </div>
        <div role="group" aria-label="Filter by topic" className="topics">
          {topics.map((item) => (
            <button key={item} data-topic={item} aria-pressed={topic === item} onClick={() => setTopic(item)}>
              {item}
            </button>
          ))}
        </div>
      </div>
      <ProjectGallery projects={projects} results={filtered} />
      {!filtered.length && (
        <div className="py-10 text-center">
          <p className="text-muted">No projects match this search.</p>
          <button
            className="text-link text-accent"
            onClick={() => {
              setTopic("All");
              setQuery("");
            }}
          >
            Show all projects <ArrowRight />
          </button>
        </div>
      )}
    </>
  );
}

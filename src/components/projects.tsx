"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Plus, Search, X } from "lucide-react";
import type { Project } from "@/content/site";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./ui/dialog";
import { CopyButton } from "./copy-button";
import { GitHub } from "./icons";
import { Tag } from "./section";

// Keep existing portfolio bookmarks valid, including projects now listed only in the archive.
export function ProjectGallery({ projects, results }: { projects: Project[]; results?: Project[] }) {
  const [selected, setSelected] = useState("");
  const compact = results !== undefined;
  const visible = results ?? projects.filter((project) => project.featured);

  useEffect(() => {
    function readLocation(event?: Event) {
      const project = projects.find((item) => window.location.hash === "#project-" + item.slug);
      setSelected(project?.slug ?? "");
      if (!event && project && !compact && !project.featured) {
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
  }, [projects, compact]);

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
  const List = compact ? "ul" : "div";
  const Item = compact ? "li" : "article";
  return (
    <>
      <List className={compact ? "rows" : "project-grid"}>
        {visible.map((project) => (
          <Item key={project.slug} id={"project-" + project.slug}>
            <Dialog open={selected === project.slug} onOpenChange={(open) => toggle(project, open)}>
              <DialogTrigger
                className={compact ? "row-link" : "project-card"}
                data-topic={project.featured}
                aria-label={project.title + " — " + project.tagline + ". View details"}
              >
                {compact ? (
                  <>
                    <span>
                      <span className="role-title">{project.title}</span>
                      <span className="caption">{project.tagline}</span>
                    </span>
                    <Plus />
                  </>
                ) : (
                  <FeaturedCard project={project} />
                )}
              </DialogTrigger>
              <ProjectDetails project={project} />
            </Dialog>
          </Item>
        ))}
      </List>
      {hiddenSelection && (
        <Dialog open onOpenChange={(open) => toggle(hiddenSelection, open)}>
          <ProjectDetails project={hiddenSelection} />
        </Dialog>
      )}
    </>
  );
}

function FeaturedCard({ project }: { project: Project }) {
  if (!project.featured) return null;
  return (
    <>
      <span className="project-heading">
        <Image
          src={`/pixels/${project.featured}.png`}
          className="project-icon"
          width={40}
          height={40}
          alt=""
          unoptimized
        />
        <span className="project-name">{project.title}</span>
        <ArrowRight className="project-arrow" />
      </span>
      <span className="caption">{project.tagline}</span>
      <span className="stack">
        {project.stack.slice(0, 3).map((name) => (
          <span key={name}>{name}</span>
        ))}
      </span>
    </>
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
          <a href={project.evidence.href} className="text-link text-accent" target="_blank" rel="noreferrer">
            {project.evidence.label} <ArrowUpRight />
          </a>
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
  const filtered = projects.filter((project) =>
    [project.title, project.tagline, ...project.stack]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <div className="mt-10 mb-6 flex items-center gap-3 rounded-xl border border-line bg-surface px-4 focus-within:border-accent">
        <Search className="text-muted" />
        <input
          aria-label="Search projects"
          placeholder="Search by name or technology"
          className="min-w-0 flex-1 py-4 outline-none!"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        {query && (
          <button className="icon-button" aria-label="Clear search" onClick={() => setQuery("")}>
            <X />
          </button>
        )}
      </div>
      <p className="mono mb-5 text-muted" role="status">
        {filtered.length} {filtered.length === 1 ? "project" : "projects"}
      </p>
      <ProjectGallery projects={projects} results={filtered} />
      {!filtered.length && (
        <p className="py-10 text-muted">Try another project name or a technology like Python.</p>
      )}
    </>
  );
}

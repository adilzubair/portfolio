import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectArchive } from "@/components/projects";
import { projects } from "@/content/site";

export const metadata = {
  title: "All projects",
  description: "Explore my work in local AI, search, developer tools and machine learning.",
  alternates: { canonical: "/projects" },
};

export default function Projects() {
  return (
    <div className="shell pt-8 pb-14 min-[921px]:pt-0">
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

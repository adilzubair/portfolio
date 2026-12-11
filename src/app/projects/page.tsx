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
    <div className="shell max-w-3xl! py-12 sm:py-20">
      <Link href="/#projects" className="text-link mb-6 text-muted">
        <ArrowLeft /> Selected projects
      </Link>
      <h1 className="display">All projects</h1>
      <ProjectArchive projects={projects} />
    </div>
  );
}

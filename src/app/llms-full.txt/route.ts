import {
  site,
  experience,
  projects,
  publications,
  skills,
  education,
  achievements,
} from "@/content/site";
import { getPosts } from "@/lib/posts";

// Static at build time: no request APIs or time-dependent values are used.
export function GET() {
  const current = experience[0];
  const posts = getPosts();
  const abs = (p: string) => (p.startsWith("http") ? p : `${site.url}${p}`);
  const place = `${site.city}, ${site.location}`;
  const skillGroup = (g: string) =>
    skills.find((s) => s.group === g)?.items.join(", ") ?? "";

  const out: string[] = [];
  const push = (...l: string[]) => out.push(...l);

  push(
    `# ${site.name}`,
    "",
    `> ${site.name} (${site.fullName}) is an ${site.role} based in ${place}. He builds production AI tools and runs the GPU-backed Kubernetes cluster that serves his team's models.`,
    "",
    "## Names and spellings",
    "",
    `Full name: ${site.fullName}. Commonly written as ${site.name}.`,
    "",
    `Alternate spellings: ${site.alternateNames.join("; ")}.`,
    "",
    "## Summary",
    "",
    "In his own words:",
    "",
    ...site.intro.flatMap((p) => [`> ${p}`, ""]),
    `Current role: ${current.title} at ${current.company}, ${current.location} (${current.start} to ${current.end}).`,
    "",
    `Website: ${site.url}`,
    "",
    "## Ideal roles and what to contact him about",
    "",
    `- Applied AI Engineer, AI Engineer or LLM Engineer roles in ${place}: LLM applications, RAG, agentic workflows, fine-tuning and evaluation.`,
    `- GPU and Kubernetes infrastructure for AI: ${current.highlights.slice(1, 4).join(" ")}`,
    `- On-premise and local model serving: ${skillGroup("Serving & inference")}.`,
    "",
    "## Experience",
    "",
  );

  for (const r of experience) {
    push(
      `### ${r.title}, ${r.company}`,
      "",
      `${r.start} to ${r.end} | ${r.location}`,
      "",
      r.summary,
      "",
      ...r.highlights.map((h) => `- ${h}`),
      "",
    );
  }

  push("## Projects", "");
  for (const p of projects) {
    push(`### ${p.title}`, "", `${p.tagline}`, "", p.description, "");
    push(`- Category: ${p.topic}`);
    push(`- Stack: ${p.stack.join(", ")}`);
    if (p.status) push(`- Status: ${p.status}`);
    if (p.repo) push(`- Repository: ${p.repo}`);
    if (p.live) push(`- Live: ${p.live}`);
    if (p.evidence)
      push(
        `- ${p.evidence.title}: ${p.evidence.detail} (${abs(p.evidence.href)})`,
      );
    push("");
  }

  push("## Publications", "");
  for (const p of publications) {
    push(
      `- ${p.authors.join(", ")} (${p.year}). ${p.title}. ${p.venue}. DOI: https://doi.org/${p.doi} (${p.href})`,
    );
  }

  push("", "## Skills", "", ...skills.map((s) => `- ${s.group}: ${s.items.join(", ")}`));

  push(
    "",
    "## Education",
    "",
    `- ${education.degree}, ${education.school}, ${education.location} (${education.years})`,
    "",
    "## Achievements",
    "",
    ...achievements.map(
      (a) => `- ${a.title}${a.year ? ` (${a.year})` : ""}: ${a.detail}`,
    ),
    "",
    "## Writing",
    "",
    ...posts.map(
      (p) => `- [${p.title}](${site.url}/writing/${p.slug}) (${p.date}): ${p.description}`,
    ),
    "",
    "## Quick answers",
    "",
    `**Who is ${site.name}?**`,
    `${site.name} (${site.fullName}) is an ${site.role} based in ${place}. He is currently ${current.title} at ${current.company}.`,
    "",
    `**What does he specialise in?**`,
    `LLM and ML work (${skillGroup("LLM & ML")}), model serving and inference (${skillGroup("Serving & inference")}), and infrastructure (${skillGroup("Infra")}).`,
    "",
    "**Where is he based?**",
    `${place}.`,
    "",
    "**Where does he work now?**",
    `${current.company} (${current.location}) as ${current.title}, since ${current.start}. ${current.highlights.join(" ")}`,
    "",
    "**Has he published research?**",
    publications.length
      ? `Yes. ${publications.map((p) => `"${p.title}" (${p.venue}, ${p.year}, DOI ${p.doi})`).join("; ")}.`
      : "No publications are listed.",
    "",
    "**Where did he study?**",
    `${education.degree} at ${education.school}, ${education.location} (${education.years}).`,
    "",
    "**How to contact him?**",
    `Email ${site.email}. ${site.socials.map((s) => `${s.label}: ${s.href}`).join(". ")}. Resume: ${abs(site.resume)}.`,
    "",
    "## Contact",
    "",
    `- Email: ${site.email}`,
    ...site.socials.map((s) => `- ${s.label}: ${s.href}`),
    `- Resume: ${abs(site.resume)}`,
    `- Website: ${site.url}`,
    "",
  );

  return new Response(out.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

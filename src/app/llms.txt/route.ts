import { site, experience, projects, publications } from "@/content/site";
import { getPosts } from "@/lib/posts";

// Static at build time: no request APIs or time-dependent values are used.
export function GET() {
  const current = experience[0];
  const posts = getPosts();
  const featured = projects.filter((p) => p.featured);
  const abs = (p: string) => (p.startsWith("http") ? p : `${site.url}${p}`);

  const lines: string[] = [
    `# ${site.name}`,
    "",
    `> ${site.name} (${site.fullName}) is an ${site.role} based in ${site.city}, ${site.location}. He builds production AI tools and runs the GPU-backed Kubernetes cluster that serves his team's models.`,
    "",
    `Currently ${current.title} at ${current.company} (${current.location}, since ${current.start}).`,
    "",
    `Core expertise: ${site.name} works on LLM applications, RAG and agents, model fine-tuning (LoRA/QLoRA), local and on-premise inference, and GPU-backed Kubernetes infrastructure.`,
    "",
    `Also searched as: ${site.alternateNames.slice(0, 11).join(", ")}.`,
    "",
    "## Profile",
    "",
    `- [Home](${site.url}/): overview, experience, skills and contact`,
    `- [Projects](${site.url}/projects): ${projects.length} projects across inference, agents, search, training and apps`,
    `- [Resume (PDF)](${abs(site.resume)}): full CV`,
    `- [Full profile for LLMs](${site.url}/llms-full.txt): complete markdown profile with Q&A`,
    "",
    "## Featured projects",
    "",
    ...featured.map((p) => {
      const href = p.repo ?? p.live ?? `${site.url}/projects`;
      return `- [${p.title}](${href}): ${p.tagline}`;
    }),
    "",
    "## Writing",
    "",
    `- [Writing index](${site.url}/writing)`,
    ...posts.map(
      (p) => `- [${p.title}](${site.url}/writing/${p.slug}): ${p.description}`,
    ),
    "",
    "## Publications",
    "",
    ...publications.map(
      (p) => `- [${p.title}](${p.href}): ${p.venue}, ${p.year}. DOI ${p.doi}`,
    ),
    "",
    "## Contact and profiles",
    "",
    `- [Email](mailto:${site.email}): ${site.email}`,
    ...site.socials.map((s) => `- [${s.label}](${s.href}): ${s.handle}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

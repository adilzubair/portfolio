import type { ReactNode } from "react";
import { site } from "@/content/site";
import { SocialIcon } from "./icons";

export function SocialLinks() {
  return (
    <ul className="socials">
      {site.socials.map(({ href, label }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
            <SocialIcon label={label} />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-xs">{children}</li>
  );
}

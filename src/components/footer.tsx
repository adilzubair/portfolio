import { ArrowUp } from "lucide-react";
import { site } from "@/content/site";

async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="shell flex items-center justify-between gap-4 border-t border-line pt-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] text-sm text-muted">
      <p>
        © <Year /> {site.name}
      </p>
      <a className="text-link" href="#main">
        Back to top <ArrowUp />
      </a>
    </footer>
  );
}

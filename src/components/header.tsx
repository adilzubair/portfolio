"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import { site } from "@/content/site";
import { ThemeToggle } from "./theme";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "./ui/dialog";

export function Header({ showWriting }: { showWriting: boolean }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("");
  const links = [
    { label: "Projects", href: "/#projects" },
    { label: "Experience", href: "/#experience" },
    { label: "About", href: "/#about" },
    ...(showWriting ? [{ label: "Writing", href: "/writing" }] : []),
  ];

  useEffect(() => {
    if (path !== "/") return;
    const sections = document.querySelectorAll("main section[id]");
    const update = () => {
      let current = "";
      for (const item of sections) {
        if (item.getBoundingClientRect().top <= 140) current = item.id;
      }
      setSection(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [path]);

  const currentPage = path.startsWith("/writing/") ? "/writing" : path;
  const active = path === "/" ? "/#" + section : currentPage;
  const navigation = (
    <nav className="nav" aria-label="Primary">
      {links.map(({ label, href }) => (
        <Link
          key={href}
          href={href}
          aria-current={
            href === active || (href === "/#projects" && path === "/projects") ? "location" : undefined
          }
          onClick={() => setOpen(false)}
        >
          {label}
        </Link>
      ))}
      <Link className="min-[901px]:hidden" href="/#contact" onClick={() => setOpen(false)}>
        Get in touch
      </Link>
    </nav>
  );

  return (
    <header className="masthead">
      <div className="shell bar">
        <Link href="/" className="brand" aria-label={site.name + ", home"}>
          <svg viewBox="0 0 32 32" className="spark" aria-hidden>
            <path
              d="M16 0v32M0 16h32M4.7 4.7l22.6 22.6M4.7 27.3 27.3 4.7"
              stroke="currentColor"
              strokeWidth="5.5"
            />
          </svg>
          {site.name}
        </Link>
        {navigation}
        <div className="flex items-center gap-1 sm:gap-4">
          <ThemeToggle />
          <Link href="/#contact" className="action">
            Get in touch <ArrowUpRight />
          </Link>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger className="icon-button mobile-nav" aria-label="Open navigation">
              <Menu />
            </DialogTrigger>
            <DialogContent aria-describedby={undefined}>
              <DialogTitle className="mono mb-5 text-muted">Navigation</DialogTitle>
              {navigation}
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}

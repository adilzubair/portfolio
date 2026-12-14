"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MapPin, Menu } from "lucide-react";
import studio from "@/assets/studio.png";
import { site } from "@/content/site";
import { ThemeToggle } from "./theme";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "./ui/dialog";

export function Header({ showWriting }: { showWriting: boolean }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("main");
  const links = [
    { label: "Home", id: "main" },
    { label: "Projects", id: "projects" },
    { label: "Experience", id: "experience" },
    { label: "Research", id: "publications" },
    ...(showWriting ? [{ label: "Writing", id: "writing" }] : []),
    { label: "About", id: "about" },
    { label: "Contact", id: "contact" },
  ];

  useEffect(() => {
    if (path !== "/") return;
    const sections = document.querySelectorAll("main section[id]");
    const update = () => {
      let current = "main";
      for (const item of sections) {
        if (item.getBoundingClientRect().top <= 140) current = item.id;
      }
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setSection(atEnd ? "contact" : current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [path]);

  const active = path === "/" ? section : path.split("/")[1];
  const navigation = (
    <nav className="nav" aria-label="Primary">
      {links.map(({ label, id }) => (
        <Link
          key={id}
          href={"/#" + id}
          aria-current={id === active ? "location" : undefined}
          onClick={() => setOpen(false)}
        >
          <svg viewBox="0 0 32 32" className="spark" aria-hidden>
            <path
              d="M16 0v32M0 16h32M4.7 4.7l22.6 22.6M4.7 27.3 27.3 4.7"
              stroke="currentColor"
              strokeWidth="5.5"
            />
          </svg>
          {label}
        </Link>
      ))}
    </nav>
  );

  return (
    <header className="masthead">
      <Link href="/#main" className="identity" aria-label={site.name + ", home"}>
        <span className="avatar">
          <Image src={studio} alt="" unoptimized preload />
        </span>
        <span className="brand">{site.name}</span>
      </Link>
      <span className="location">
        <MapPin /> {site.city}, UAE
      </span>
      {navigation}
      <div className="tools">
        <ThemeToggle />
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger className="mobile-nav icon-button" aria-label="Open navigation">
            <Menu />
          </DialogTrigger>
          <DialogContent aria-describedby={undefined}>
            <DialogTitle className="sr-only">Navigation</DialogTitle>
            {navigation}
          </DialogContent>
        </Dialog>
      </div>
    </header>
  );
}

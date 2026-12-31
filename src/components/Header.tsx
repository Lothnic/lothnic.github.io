"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SiteLink } from "./SiteLink";
import { ThemeToggle } from "./ThemeToggle";
import { Wordmark } from "./Wordmark";

const PAGES = [
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Writing" },
];

export function Header() {
  const path = usePathname();

  return (
    <header className="site-header col">
      <Link href="/" className="quiet" aria-label="Lothnic, home">
        <Wordmark className="h-[0.85rem] w-auto min-[26rem]:h-[0.95rem]" />
      </Link>
      <nav aria-label="Main">
        {PAGES.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="quiet"
            aria-current={path === href ? "page" : path.startsWith(`${href}/`) ? "true" : undefined}
          >
            {label}
          </Link>
        ))}
        <SiteLink href="/resume.pdf" className="quiet">
          Resume
        </SiteLink>
        <ThemeToggle />
      </nav>
    </header>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";

const links = [
  { href: "/work/", label: "Work" },
  { href: "/engineering/", label: "Engineering" },
  { href: "/about/", label: "About" },
  { href: "/capabilities/", label: "Capabilities" },
  { href: "/writing/", label: "Writing" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="wordmark" href="/" aria-label="Asimwe Manyusi Alphonce home">
          <span className="wordmark-mark">AM<span>.</span></span>
          <span className="wordmark-name">Asimwe Manyusi<br />Alphonce</span>
        </Link>

        <nav id="primary-navigation" className={`desktop-nav ${open ? "nav-open" : ""}`} aria-label="Main navigation">
          {links.map((link) => {
            const route = link.href.slice(0, -1);
            const active = pathname === route || pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={active ? "nav-link active" : "nav-link"}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
          <Link className="mobile-contact-link" href="/contact/" onClick={() => setOpen(false)}>
            Let’s talk <ArrowUpRight size={15} />
          </Link>
        </nav>

        <div className="header-actions">
          <ThemeToggle />
          <Link className="header-contact" href="/contact/">
            Let’s talk <ArrowUpRight size={15} />
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="primary-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}
"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { navLinks } from "@/lib/data";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 10);
    }
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a
        href="https://vertexstudio.example"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed right-2 top-1.5 z-[110] flex select-none items-center gap-1 rounded-full border border-line/70 bg-[color:var(--surface)]/70 px-2.5 py-1 text-[8.5px] uppercase tracking-wider text-bodytext/70 backdrop-blur-sm transition-colors hover:border-gold/60 hover:text-gold sm:right-3 sm:top-2 sm:gap-1.5 sm:px-3 sm:text-[10px]"
      >
        <span className="opacity-70">Created by</span>
        <span className="font-display normal-case tracking-normal text-[9px] text-[color:var(--text)] sm:text-[11px]">
          Vertex Studio
        </span>
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-[100] backdrop-blur-md transition-colors ${
          scrolled ? "border-b border-line" : "border-b border-transparent"
        }`}
        style={{ background: "var(--nav-bg)" }}
      >
        <div className="page-x mx-auto flex h-[84px] w-full max-w-wrap items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5 font-display text-[22px] text-[color:var(--text)]">
            <svg viewBox="0 0 30 30" className="h-[26px] w-[26px] flex-none">
              <circle cx="15" cy="15" r="9" fill="none" stroke="var(--gold, #C8A96A)" strokeWidth="1" />
              <circle cx="15" cy="15" r="4" fill="none" stroke="var(--gold, #C8A96A)" strokeWidth="1" />
            </svg>
            Lumière
          </a>

          <nav className="hidden items-center gap-9 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] uppercase tracking-wider text-bodytext transition-colors hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <a
              href="#contact"
              className="hidden rounded-sm bg-primary px-6 py-3 text-[13px] font-semibold uppercase tracking-wider text-cream transition-colors hover:bg-gold hover:text-primary sm:inline-flex"
            >
              Book now
            </a>
            <button
              className="flex h-9 w-9 items-center justify-center lg:hidden"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={22} className="text-[color:var(--text)]" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`page-x fixed inset-0 top-[84px] z-[99] flex flex-col gap-7 bg-[color:var(--bg)] py-8 transition-all lg:hidden ${
          menuOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        <button
          className="absolute right-5 top-8 sm:right-8"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        >
          <X size={22} className="text-[color:var(--text)]" />
        </button>
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="font-display text-[26px] text-[color:var(--text)]"
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setMenuOpen(false)}
          className="mt-4 inline-flex w-fit rounded-sm bg-primary px-6 py-3 text-[13px] font-semibold uppercase tracking-wider text-cream"
        >
          Book now
        </a>
      </div>
    </>
  );
}

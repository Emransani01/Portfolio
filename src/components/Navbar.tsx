"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

const navLinks = [
  { name: "Home", id: "home", href: "/#home" },
  { name: "About", id: "about", href: "/#about" },
  { name: "Skills", id: "skills", href: "/#skills" },
  { name: "Qualification", id: "qualification", href: "/#qualification" },
  { name: "Projects", id: "projects", href: "/#projects" },
];

const SECTION_OFFSET = 88;

function getActiveSection(): string | null {
  const sections = navLinks
    .map((link) => document.getElementById(link.id))
    .filter((section): section is HTMLElement => section !== null);

  if (sections.length === 0) return null;

  let current = sections[0].id;

  for (const section of sections) {
    if (section.getBoundingClientRect().top <= SECTION_OFFSET) {
      current = section.id;
    }
  }

  return current;
}

function subscribeToActiveSection(onStoreChange: () => void) {
  window.addEventListener("scroll", onStoreChange, { passive: true });
  window.addEventListener("resize", onStoreChange);
  window.addEventListener("hashchange", onStoreChange);

  return () => {
    window.removeEventListener("scroll", onStoreChange);
    window.removeEventListener("resize", onStoreChange);
    window.removeEventListener("hashchange", onStoreChange);
  };
}

function getServerActiveSection(): string | null {
  return null;
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const activeSection = useSyncExternalStore(
    subscribeToActiveSection,
    getActiveSection,
    getServerActiveSection,
  );

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-line shadow-sm backdrop-blur-md dark:shadow-lg dark:shadow-black/20 ${
        isOpen ? "bg-header-solid" : "bg-header"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            href="/#home"
            className="rounded-md text-xl font-bold tracking-wider text-strong sm:text-2xl"
          >
            <span className="text-accent-text">&lt;</span>Developer
            <span className="text-accent-text">/&gt;</span>
          </Link>

          <div className="hidden items-center gap-1 min-[880px]:flex">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                aria-current={activeSection === link.id ? "location" : undefined}
                className="rounded-lg px-3 py-2 text-sm font-medium text-body transition-colors hover:bg-card-hover hover:text-accent-text"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/#contact"
              className="ml-3 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover"
            >
              Contact Me
            </Link>
            <ThemeToggle className="ml-2" />
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-line-strong text-body transition-colors hover:border-accent hover:text-strong min-[880px]:hidden"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {isOpen ? (
          <div
            id="mobile-menu"
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line py-3 min-[880px]:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={activeSection === link.id ? "location" : undefined}
                  className="rounded-lg px-3 py-2.5 text-base font-medium text-body transition-colors hover:bg-card-hover hover:text-accent-text"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/#contact"
                onClick={() => setIsOpen(false)}
                className="mt-2 rounded-lg bg-accent px-3 py-2.5 text-center text-base font-semibold text-on-accent transition-colors hover:bg-accent-hover"
              >
                Contact Me
              </Link>
              <ThemeToggle showLabel className="mt-2" />
            </div>
          </div>
        ) : null}
      </nav>
    </header>
  );
}

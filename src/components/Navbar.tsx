"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { CloseIcon, MenuIcon } from "./Icons";
import { ThemeToggle } from "./ThemeToggle";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#education", label: "Education" },
  { href: "/#contact", label: "Contact" },
  { href: "/cv", label: "CV" },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link
          href="/"
          className="shrink-0 whitespace-nowrap text-sm font-semibold tracking-tight text-fg hover:text-accent"
          onClick={() => setMenuOpen(false)}
        >
          {profile.name}
        </Link>

        <div className="flex items-center gap-2">
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((item) => {
                const isCvCurrent = item.href === "/cv" && pathname === "/cv";
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isCvCurrent ? "page" : undefined}
                      className="inline-flex rounded-md px-2.5 py-1.5 text-sm font-medium whitespace-nowrap text-fg-secondary transition-colors hover:bg-surface hover:text-fg"
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <ThemeToggle />

          <button
            type="button"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-bg text-fg-secondary transition-colors hover:bg-surface hover:text-fg md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-primary-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-primary-nav"
          aria-label="Primary mobile"
          className="border-t border-border bg-bg px-5 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((item) => {
              const isCvCurrent = item.href === "/cv" && pathname === "/cv";
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isCvCurrent ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-md px-3 py-2 text-sm font-medium text-fg-secondary transition-colors hover:bg-surface hover:text-fg"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}

"use client";

import { useEffect } from "react";
import { MoonIcon, SunIcon } from "./Icons";

const STORAGE_KEY = "color-scheme";

function getSystemScheme(): "light" | "dark" {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getMetaElement(): HTMLMetaElement | null {
  return document.querySelector('meta[name="color-scheme"]');
}

function applyScheme(stored: string | null) {
  const meta = getMetaElement();
  if (!meta) return;
  meta.content = stored === "light" || stored === "dark" ? stored : "light dark";
}

export function ThemeToggle() {
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === null) {
        applyScheme(event.newValue);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleToggle = () => {
    const meta = getMetaElement();
    const system = getSystemScheme();
    const current =
      meta?.content === "light" || meta?.content === "dark"
        ? meta.content
        : system;
    const target = current === "dark" ? "light" : "dark";

    const nextStored = target === system ? null : target;
    applyScheme(nextStored);

    try {
      if (nextStored === null) {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, nextStored);
      }
    } catch {
      // Storage may be unavailable; in-memory theme switch still applies.
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-bg text-fg-secondary transition-colors hover:bg-surface hover:text-fg"
    >
      <span className="theme-toggle-dark-option">
        <MoonIcon className="h-4 w-4" />
        <span className="sr-only">Switch to dark theme</span>
      </span>
      <span className="theme-toggle-light-option">
        <SunIcon className="h-4 w-4" />
        <span className="sr-only">Switch to light theme</span>
      </span>
    </button>
  );
}

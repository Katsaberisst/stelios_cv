import Link from "next/link";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="no-print border-t border-border bg-surface/50">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 px-5 py-8 text-sm text-fg-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-medium text-fg-secondary">{profile.name}</p>
          <p>{profile.location}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link href="/cv" className="hover:text-accent">
            Printable CV
          </Link>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent"
          >
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}

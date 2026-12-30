import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The requested page could not be found.",
};

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col items-start justify-center px-5 py-24 sm:px-8 sm:py-32">
      <p className="text-sm font-semibold tracking-wide text-accent uppercase">
        404
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-fg sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-fg-secondary">
        The page you are looking for does not exist or may have been moved.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-accent-contrast transition-colors hover:bg-accent-hover"
        >
          Back to home
        </Link>
        <Link
          href="/cv"
          className="inline-flex items-center justify-center rounded-md border border-border bg-bg px-5 py-2.5 text-sm font-semibold text-fg transition-colors hover:bg-surface"
        >
          View printable CV
        </Link>
      </div>
    </main>
  );
}

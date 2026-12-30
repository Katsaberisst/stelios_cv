import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon, DownloadIcon } from "@/components/Icons";
import { PrintButton } from "@/components/PrintButton";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "CV",
  description: `Printable single-page A4 curriculum vitae for ${profile.name}, ${profile.title}.`,
  alternates: {
    canonical: "/cv",
  },
};

export default function CvPage() {
  return (
    <main className="cv-wrapper mx-auto max-w-[210mm] px-4 py-8 sm:px-6 sm:py-10">
      {/* Screen-only toolbar */}
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-fg-secondary transition-colors hover:text-accent"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          <span>Back to portfolio</span>
        </Link>
        <div className="flex flex-wrap items-center gap-2.5">
          <PrintButton />
          <a
            href={profile.cvPdfPath}
            download
            className="inline-flex items-center gap-2 rounded-md border border-border bg-bg px-4 py-2 text-sm font-semibold text-fg transition-colors hover:bg-surface"
          >
            <DownloadIcon className="h-4 w-4" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      {/* Printable A4 CV sheet */}
      <article
        aria-label={`Curriculum Vitae of ${profile.name}`}
        className="cv-sheet rounded-lg border border-border bg-bg p-6 text-fg shadow-sm sm:p-10 print:p-0"
      >
        {/* Header */}
        <header className="border-b-2 border-accent pb-3.5 print:pb-2.5">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h1 className="text-2xl font-bold tracking-tight text-fg sm:text-[1.75rem] print:text-[18pt] print:leading-tight">
              {profile.name}
            </h1>
            <p className="text-sm font-semibold text-accent print:text-[10pt]">
              {profile.title}
            </p>
          </div>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-fg-secondary print:mt-1.5 print:text-[8.2pt]">
            <span>{profile.location}</span>
            <a href={profile.phoneHref} className="hover:text-accent">
              {profile.phone}
            </a>
            <a href={`mailto:${profile.email}`} className="hover:text-accent">
              {profile.email}
            </a>
          </div>
          <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-accent print:mt-0.5 print:text-[8pt]">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              {profile.linkedinLabel}
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              {profile.githubLabel}
            </a>
            <a
              href={profile.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              katsaberis-cv.vercel.app
            </a>
          </div>
        </header>

        {/* Summary */}
        <section
          aria-labelledby="cv-summary"
          className="cv-section mt-4 print:mt-3"
        >
          <h2
            id="cv-summary"
            className="border-b border-border pb-1 text-xs font-bold tracking-wider text-accent uppercase print:pb-0.5 print:text-[8.2pt]"
          >
            Profile
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-fg-secondary print:mt-1.5 print:text-[8.5pt] print:leading-[1.35]">
            {profile.summary}
          </p>
        </section>

        {/* Experience */}
        <section
          aria-labelledby="cv-experience"
          className="cv-section mt-4 print:mt-3"
        >
          <h2
            id="cv-experience"
            className="border-b border-border pb-1 text-xs font-bold tracking-wider text-accent uppercase print:pb-0.5 print:text-[8.2pt]"
          >
            Experience
          </h2>
          <ol className="mt-2.5 space-y-2.5 print:mt-1.5 print:space-y-2">
            {profile.experience.map((item) => (
              <li key={item.id} className="cv-item">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <p className="text-xs font-semibold text-fg print:text-[8.8pt]">
                    {item.role}
                    <span className="font-normal text-fg-secondary">
                      {" "}
                      — {item.organization}
                    </span>
                  </p>
                  <p className="shrink-0 text-[11px] font-medium text-fg-muted tabular-nums print:text-[8pt]">
                    {item.period}
                  </p>
                </div>
                <p className="mt-0.5 text-xs leading-snug text-fg-secondary print:text-[8.2pt] print:leading-[1.3]">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Projects */}
        <section
          aria-labelledby="cv-projects"
          className="cv-section mt-4 print:mt-3"
        >
          <h2
            id="cv-projects"
            className="border-b border-border pb-1 text-xs font-bold tracking-wider text-accent uppercase print:pb-0.5 print:text-[8.2pt]"
          >
            Selected Projects
          </h2>
          <ul className="mt-2.5 space-y-2.5 print:mt-1.5 print:space-y-2">
            {profile.projects.map((project) => (
              <li key={project.id} className="cv-item">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <p className="text-xs font-semibold text-fg print:text-[8.8pt]">
                    {project.title}
                    <span className="font-normal text-fg-secondary">
                      {" "}
                      — {project.subtitle}
                    </span>
                  </p>
                  {(project.timeframe || project.statusNote) && (
                    <p className="shrink-0 text-[11px] font-medium text-fg-muted print:text-[8pt]">
                      {[project.timeframe, project.statusNote]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  )}
                </div>
                <p className="mt-0.5 text-xs leading-snug text-fg-secondary print:text-[8.2pt] print:leading-[1.3]">
                  {project.description}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* Education */}
        <section
          aria-labelledby="cv-education"
          className="cv-section mt-4 print:mt-3"
        >
          <h2
            id="cv-education"
            className="border-b border-border pb-1 text-xs font-bold tracking-wider text-accent uppercase print:pb-0.5 print:text-[8.2pt]"
          >
            Education
          </h2>
          <ul className="mt-2 space-y-1.5 print:mt-1.5 print:space-y-1.5">
            {profile.education.map((edu) => (
              <li
                key={edu.id}
                className="cv-item flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
              >
                <p className="text-xs text-fg print:text-[8.4pt]">
                  <span className="font-semibold">{edu.degree}</span>
                  <span className="text-fg-secondary">
                    {" "}
                    — {edu.institution}
                    {edu.note ? ` (${edu.note})` : ""}
                  </span>
                </p>
                <p className="shrink-0 text-[11px] font-medium text-fg-muted tabular-nums print:text-[8pt]">
                  {edu.period}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* Skills */}
        <section
          aria-labelledby="cv-skills"
          className="cv-section mt-4 print:mt-3"
        >
          <h2
            id="cv-skills"
            className="border-b border-border pb-1 text-xs font-bold tracking-wider text-accent uppercase print:pb-0.5 print:text-[8.2pt]"
          >
            Skills
          </h2>
          <dl className="mt-2 space-y-1 text-xs print:mt-1.5 print:space-y-1 print:text-[8.2pt]">
            {profile.skillGroups.map((group) => (
              <div
                key={group.category}
                className="grid gap-0.5 sm:grid-cols-[140px_1fr] sm:gap-2 print:grid-cols-[36mm_1fr]"
              >
                <dt className="font-semibold text-fg">{group.category}:</dt>
                <dd className="text-fg-secondary">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Languages */}
        <section
          aria-labelledby="cv-languages"
          className="cv-section mt-4 print:mt-3"
        >
          <h2
            id="cv-languages"
            className="border-b border-border pb-1 text-xs font-bold tracking-wider text-accent uppercase print:pb-0.5 print:text-[8.2pt]"
          >
            Languages
          </h2>
          <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-xs text-fg-secondary print:mt-1.5 print:text-[8.2pt]">
            {profile.languages.map((lang) => (
              <li key={lang.name}>
                <span className="font-semibold text-fg">{lang.name}:</span>{" "}
                {lang.level}
                {lang.detail ? ` (${lang.detail})` : ""}
              </li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}

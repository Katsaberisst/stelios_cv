import Link from "next/link";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import {
  DownloadIcon,
  ExternalLinkIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/Icons";
import { profile } from "@/data/profile";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-4xl px-5 sm:px-8">
      {/* Hero */}
      <section
        aria-labelledby="hero-heading"
        className="border-b border-border py-14 sm:py-20"
      >
        <p className="inline-flex items-center gap-1.5 text-sm text-fg-muted">
          <MapPinIcon className="h-4 w-4 shrink-0" />
          <span>{profile.location}</span>
        </p>

        <h1
          id="hero-heading"
          className="mt-4 text-3xl font-bold tracking-tight text-fg sm:text-5xl"
          style={{ textWrap: "balance" }}
        >
          {profile.name}
        </h1>

        <p className="mt-2 text-lg font-medium text-accent sm:text-xl">
          {profile.title}
        </p>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-fg-secondary">
          {profile.heroSummary}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={profile.cvPdfPath}
            download
            className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-accent-contrast transition-colors hover:bg-accent-hover"
          >
            <DownloadIcon className="h-4 w-4" />
            <span>Download CV (PDF)</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-bg px-5 py-2.5 text-sm font-semibold text-fg transition-colors hover:bg-surface"
          >
            <MailIcon className="h-4 w-4" />
            <span>Contact</span>
          </a>
          <Link
            href="/cv"
            className="px-2 py-2 text-sm font-medium text-accent underline underline-offset-4 transition-colors hover:text-accent-hover"
          >
            View printable CV
          </Link>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="scroll-mt-20 border-b border-border py-12 sm:py-16"
      >
        <h2
          id="about-heading"
          className="text-xl font-semibold tracking-tight text-fg sm:text-2xl"
        >
          About
        </h2>
        <div className="mt-5 grid gap-8 md:grid-cols-3">
          <div className="space-y-4 text-base leading-relaxed text-fg-secondary md:col-span-2">
            <p>{profile.summary}</p>
            <p className="text-sm leading-relaxed text-fg-muted">
              {profile.aiWorkflowNote}
            </p>
          </div>
          <dl className="space-y-3 rounded-lg border border-border bg-surface p-5 text-sm">
            <div>
              <dt className="font-medium text-fg-muted">Location</dt>
              <dd className="mt-0.5 text-fg">{profile.location}</dd>
            </div>
            <div>
              <dt className="font-medium text-fg-muted">Languages</dt>
              <dd className="mt-0.5 text-fg">
                {profile.languages
                  .map((lang) => `${lang.name} (${lang.level})`)
                  .join(", ")}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-fg-muted">Education</dt>
              <dd className="mt-0.5 text-fg">B.Sc. Digital Systems</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Skills */}
      <section
        id="skills"
        aria-labelledby="skills-heading"
        className="scroll-mt-20 border-b border-border py-12 sm:py-16"
      >
        <h2
          id="skills-heading"
          className="text-xl font-semibold tracking-tight text-fg sm:text-2xl"
        >
          Skills
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {profile.skillGroups.map((group) => (
            <div
              key={group.category}
              className="rounded-lg border border-border bg-surface p-5"
            >
              <h3 className="text-sm font-semibold tracking-wide text-accent uppercase">
                {group.category}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-border bg-bg px-2.5 py-1 text-sm text-fg-secondary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="scroll-mt-20 border-b border-border py-12 sm:py-16"
      >
        <h2
          id="projects-heading"
          className="text-xl font-semibold tracking-tight text-fg sm:text-2xl"
        >
          Projects
        </h2>
        <div className="mt-6 space-y-5">
          {profile.projects.map((project) => (
            <article
              key={project.id}
              className="rounded-lg border border-border bg-surface p-5 sm:p-6"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <h3 className="text-lg font-semibold text-fg">
                  {project.title}
                </h3>
                {(project.timeframe || project.statusNote) && (
                  <p className="shrink-0 text-sm text-fg-muted">
                    {[project.timeframe, project.statusNote]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                )}
              </div>
              <p className="mt-1 text-sm font-medium text-accent">
                {project.subtitle}
              </p>
              <p className="mt-3 text-base leading-relaxed text-fg-secondary">
                {project.description}
              </p>
              <ul
                aria-label={`Technologies used in ${project.title}`}
                className="mt-4 flex flex-wrap gap-2"
              >
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md bg-surface-accent px-2.5 py-0.5 text-xs font-medium text-accent"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="scroll-mt-20 border-b border-border py-12 sm:py-16"
      >
        <h2
          id="experience-heading"
          className="text-xl font-semibold tracking-tight text-fg sm:text-2xl"
        >
          Experience
        </h2>
        <ol className="mt-6 divide-y divide-border">
          {profile.experience.map((item) => (
            <li key={item.id} className="py-5 first:pt-0 last:pb-0">
              <article>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <h3 className="text-base font-semibold text-fg sm:text-lg">
                    {item.role}
                  </h3>
                  <p className="shrink-0 text-sm font-medium text-fg-muted tabular-nums">
                    {item.period}
                  </p>
                </div>
                <p className="mt-0.5 text-sm font-medium text-accent">
                  {item.organization}
                </p>
                <p className="mt-2.5 text-base leading-relaxed text-fg-secondary">
                  {item.description}
                </p>
              </article>
            </li>
          ))}
        </ol>
      </section>

      {/* Education & Languages */}
      <section
        id="education"
        aria-labelledby="education-heading"
        className="scroll-mt-20 border-b border-border py-12 sm:py-16"
      >
        <h2
          id="education-heading"
          className="text-xl font-semibold tracking-tight text-fg sm:text-2xl"
        >
          Education &amp; Languages
        </h2>
        <div className="mt-6 grid gap-8 md:grid-cols-3">
          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold tracking-wide text-accent uppercase">
              Education
            </h3>
            <ul className="mt-4 divide-y divide-border">
              {profile.education.map((edu) => (
                <li key={edu.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <p className="font-semibold text-fg">{edu.degree}</p>
                    <p className="shrink-0 text-sm text-fg-muted tabular-nums">
                      {edu.period}
                    </p>
                  </div>
                  <p className="mt-0.5 text-sm text-fg-secondary">
                    {edu.institution}
                    {edu.note ? ` · ${edu.note}` : ""}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wide text-accent uppercase">
              Languages
            </h3>
            <ul className="mt-4 space-y-4">
              {profile.languages.map((lang) => (
                <li
                  key={lang.name}
                  className="rounded-lg border border-border bg-surface p-4"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-semibold text-fg">{lang.name}</span>
                    <span className="text-sm font-medium text-accent">
                      {lang.level}
                    </span>
                  </div>
                  {lang.detail && (
                    <p className="mt-1 text-sm leading-snug text-fg-secondary">
                      {lang.detail}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="scroll-mt-20 py-12 sm:py-16"
      >
        <h2
          id="contact-heading"
          className="text-xl font-semibold tracking-tight text-fg sm:text-2xl"
        >
          Contact
        </h2>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-fg-secondary">
          Based in {profile.location}. Reach out directly by email, phone,
          LinkedIn, or GitHub.
        </p>

        <div className="mt-6 space-y-4 rounded-lg border border-border bg-surface p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-w-0 items-center gap-2.5 text-base font-medium break-all text-fg hover:text-accent"
            >
              <MailIcon className="h-4 w-4 shrink-0 text-accent" />
              <span>{profile.email}</span>
            </a>
            <CopyEmailButton email={profile.email} />
          </div>

          <div className="border-t border-border pt-4">
            <a
              href={profile.phoneHref}
              className="inline-flex items-center gap-2.5 text-base font-medium text-fg hover:text-accent"
            >
              <PhoneIcon className="h-4 w-4 shrink-0 text-accent" />
              <span>{profile.phone}</span>
            </a>
          </div>

          <div className="flex flex-wrap gap-3 border-t border-border pt-4">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-bg px-4 py-2 text-sm font-medium text-fg transition-colors hover:bg-surface-accent hover:text-accent"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
              <ExternalLinkIcon className="h-3.5 w-3.5 text-fg-muted" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-bg px-4 py-2 text-sm font-medium text-fg transition-colors hover:bg-surface-accent hover:text-accent"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
              <ExternalLinkIcon className="h-3.5 w-3.5 text-fg-muted" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

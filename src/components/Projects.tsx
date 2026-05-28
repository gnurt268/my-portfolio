"use client";

import { ExternalLink } from "lucide-react";
import { projects, ui, t } from "@/data/content";
import { useLang } from "@/lib/i18n";
import { Section } from "./Section";
import { StaggerContainer, StaggerItem } from "./Reveal";
import { GithubIcon } from "./icons";

const badge =
  "rounded-full border border-card-border bg-background px-3 py-1 text-xs font-medium text-foreground";

const linkBtn =
  "inline-flex items-center gap-1.5 rounded-lg border border-card-border px-3 py-2 text-sm font-medium transition-colors hover:border-primary/50 hover:text-primary";

export function Projects() {
  const { lang } = useLang();

  return (
    <Section id="projects" title={t(ui.sections.projects, lang)}>
      <StaggerContainer className="space-y-6">
        {projects.map((project) => (
          <StaggerItem key={project.name}>
            <article className="rounded-xl border border-card-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-bold">{project.name}</h3>
                <span className="text-sm text-muted">{t(project.period, lang)}</span>
              </div>
              <p className="mt-2 text-sm text-muted">{t(project.tagline, lang)}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span key={s} className={badge}>
                    {s}
                  </span>
                ))}
              </div>

              <h4 className="mt-5 text-xs font-semibold uppercase tracking-wide text-primary">
                {t(ui.labels.highlights, lang)}
              </h4>
              <ul className="mt-2 space-y-1.5 text-sm text-muted">
                {project.highlights[lang].map((h, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-0.5 text-primary">▹</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkBtn}
                >
                  <GithubIcon className="h-4 w-4" />
                  {t(ui.labels.viewCode, lang)}
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkBtn}
                  >
                    <ExternalLink className="h-4 w-4" />
                    {t(ui.labels.liveDemo, lang)}
                  </a>
                )}
              </div>
            </article>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Section>
  );
}

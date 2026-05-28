"use client";

import { Briefcase, GraduationCap } from "lucide-react";
import { experience, education, ui, t } from "@/data/content";
import { useLang } from "@/lib/i18n";
import { Section } from "./Section";
import { StaggerContainer, StaggerItem } from "./Reveal";

const badge =
  "rounded-full border border-card-border bg-background px-3 py-1 text-xs font-medium text-foreground";

const card =
  "rounded-xl border border-card-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5";

export function Experience() {
  const { lang } = useLang();

  return (
    <Section id="experience" title={t(ui.sections.experience, lang)}>
      <div className="mb-12">
        <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold">
          <Briefcase className="h-5 w-5 text-primary" />
          {t(ui.labels.workExperience, lang)}
        </h3>
        <StaggerContainer className="space-y-6">
          {experience.map((job) => (
            <StaggerItem key={job.company} className={card}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="text-base font-bold">
                  {job.company}
                  <span className="font-normal text-muted"> · {t(job.role, lang)}</span>
                </h4>
                <span className="text-sm text-muted">{t(job.period, lang)}</span>
              </div>
              <p className="mt-2 text-sm font-medium">{t(job.project, lang)}</p>
              <ul className="mt-3 space-y-1.5 text-sm text-muted">
                {job.bullets[lang].map((b, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-0.5 text-primary">▹</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {job.tech.map((x) => (
                  <span key={x} className={badge}>
                    {x}
                  </span>
                ))}
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      <div>
        <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold">
          <GraduationCap className="h-5 w-5 text-primary" />
          {t(ui.labels.education, lang)}
        </h3>
        <StaggerContainer className="space-y-4">
          {education.map((ed) => (
            <StaggerItem key={ed.school} className={card}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="text-base font-bold">{ed.school}</h4>
                <span className="text-sm text-muted">{t(ed.period, lang)}</span>
              </div>
              <p className="mt-1 text-sm">{t(ed.major, lang)}</p>
              <p className="mt-1 text-sm text-muted">{t(ed.note, lang)}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </Section>
  );
}

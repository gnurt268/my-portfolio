"use client";

import { skillGroups, ui, t } from "@/data/content";
import { useLang } from "@/lib/i18n";
import { Section } from "./Section";
import { StaggerContainer, StaggerItem } from "./Reveal";

export function Skills() {
  const { lang } = useLang();

  return (
    <Section id="skills" title={t(ui.sections.skills, lang)}>
      <StaggerContainer className="grid gap-5 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <StaggerItem
            key={group.label.en}
            className="group h-full rounded-xl border border-card-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
          >
            <h3 className="text-xs font-semibold uppercase tracking-wide text-primary">
              {t(group.label, lang)}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-card-border bg-background px-3 py-1 text-sm text-foreground transition-colors group-hover:border-primary/30"
                >
                  {skill}
                </span>
              ))}
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Section>
  );
}

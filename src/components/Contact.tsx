"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { profile, ui, t } from "@/data/content";
import { useLang } from "@/lib/i18n";
import { Section } from "./Section";
import { Reveal, StaggerContainer, StaggerItem } from "./Reveal";
import { GithubIcon, LinkedinIcon } from "./icons";

const social =
  "flex h-11 w-11 items-center justify-center rounded-full border border-card-border text-muted transition-all hover:scale-110 hover:border-primary/50 hover:text-primary";

export function Contact() {
  const { lang } = useLang();

  const details = [
    {
      icon: <Mail className="h-5 w-5 text-primary" />,
      label: t(ui.contact.emailLabel, lang),
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      icon: <Phone className="h-5 w-5 text-primary" />,
      label: t(ui.contact.phoneLabel, lang),
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
    },
    {
      icon: <MapPin className="h-5 w-5 text-primary" />,
      label: t(ui.contact.locationLabel, lang),
      value: t(ui.hero.location, lang),
      href: undefined,
    },
  ];

  return (
    <Section id="contact" title={t(ui.sections.contact, lang)}>
      <Reveal>
        <p className="max-w-2xl text-base text-muted">{t(ui.contact.intro, lang)}</p>
      </Reveal>

      <StaggerContainer className="mt-8 grid gap-4 sm:grid-cols-3">
        {details.map((d) => {
          const inner = (
            <div className="flex h-full flex-col gap-1 rounded-xl border border-card-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
              <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted">
                {d.icon}
                {d.label}
              </span>
              <span className="mt-1 break-words text-sm font-medium text-foreground">{d.value}</span>
            </div>
          );
          return (
            <StaggerItem key={d.label} className="h-full">
              {d.href ? (
                <a href={d.href} className="block h-full">
                  {inner}
                </a>
              ) : (
                inner
              )}
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      <Reveal className="mt-8 flex items-center gap-4">
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className={social}
        >
          <GithubIcon className="h-5 w-5" />
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className={social}
        >
          <LinkedinIcon className="h-5 w-5" />
        </a>
        <a href={`mailto:${profile.email}`} aria-label="Email" className={social}>
          <Mail className="h-5 w-5" />
        </a>
      </Reveal>
    </Section>
  );
}

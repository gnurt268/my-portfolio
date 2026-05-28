"use client";

import { profile, ui, t } from "@/data/content";
import { useLang } from "@/lib/i18n";

export function Footer() {
  const { lang } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-card-border">
      <div className="mx-auto max-w-5xl px-4 py-8 text-center text-sm text-muted sm:px-6">
        <p>
          © {year} {profile.name}
        </p>
        <p className="mt-1">{t(ui.footer.builtWith, lang)}</p>
      </div>
    </footer>
  );
}

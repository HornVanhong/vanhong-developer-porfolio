"use client";

import { profile } from "@/data/portfolio";
import { useI18n } from "@/i18n/provider";
import { isExternal, SocialIcon } from "@/components/icons/social-icon";
import { BackToTop } from "@/components/layout/back-to-top";
import { CurrentYear } from "@/components/layout/current-year";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="relative border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-center font-mono text-xs tracking-wider text-muted-foreground sm:text-left">
          © <CurrentYear /> {profile.name}. {t.footer.builtWith} <span className="text-neon">Next.js</span>,{" "}
          <span className="text-neon-2">Three.js</span> {t.footer.and} {t.footer.coffee}
        </p>
        <div className="flex items-center gap-2">
          {profile.socials.map((s) => (
            <a
              key={s.platform}
              href={s.href}
              target={isExternal(s.href) ? "_blank" : undefined}
              rel="noreferrer"
              aria-label={s.label}
              className="grid size-9 place-items-center rounded-lg border border-border text-muted-foreground transition hover:border-neon/50 hover:text-neon"
            >
              <SocialIcon platform={s.platform} className="size-4" />
            </a>
          ))}
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}

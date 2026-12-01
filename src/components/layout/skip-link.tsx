"use client";

import { useI18n } from "@/i18n/provider";

export function SkipLink() {
  const { t } = useI18n();
  return (
    <a
      href="#main"
      className="sr-only z-[100] rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
    >
      {t.common.skipToContent}
    </a>
  );
}

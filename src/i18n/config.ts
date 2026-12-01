export const locales = ["en", "km", "ko"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeMeta: Record<Locale, { label: string; short: string; htmlLang: string; ogLocale: string }> = {
  en: { label: "English", short: "EN", htmlLang: "en", ogLocale: "en_US" },
  km: { label: "ខ្មែរ", short: "KH", htmlLang: "km", ogLocale: "km_KH" },
  ko: { label: "한국어", short: "KO", htmlLang: "ko", ogLocale: "ko_KR" },
};

export const LOCALE_COOKIE = "NEXT_LOCALE";

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** Fill `{name}` placeholders in a dictionary string. */
export function fmt(template: string, vars: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const KM_MONTHS = ["មករា", "កុម្ភៈ", "មីនា", "មេសា", "ឧសភា", "មិថុនា", "កក្កដា", "សីហា", "កញ្ញា", "តុលា", "វិច្ឆិកា", "ធ្នូ"];

/**
 * Localise English month names inside a free-text date string,
 * e.g. "Sep 2025 — Jan 2026" → "កញ្ញា 2025 — មករា 2026" / "2025년 9월 — 2026년 1월".
 */
export function localizeDates(text: string, locale: Locale) {
  if (locale === "en" || !text) return text;
  const re = new RegExp(`\\b(${MONTHS.join("|")})\\b(?:\\s+(\\d{4}))?`, "g");
  return text.replace(re, (_, mon: string, year?: string) => {
    const i = MONTHS.indexOf(mon);
    if (locale === "km") return year ? `${KM_MONTHS[i]} ${year}` : KM_MONTHS[i];
    return year ? `${year}년 ${i + 1}월` : `${i + 1}월`;
  });
}

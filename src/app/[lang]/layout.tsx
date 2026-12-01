import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono, Kantumruy_Pro, Noto_Sans_KR } from "next/font/google";

import { profile, siteConfig } from "@/data/portfolio";
import { hasLocale, localeMeta, locales } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { I18nProvider } from "@/i18n/provider";
import { ThemeProvider, themeScript } from "@/components/providers/theme-provider";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import "../globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });
// Script fonts: only downloaded by the browser when Khmer / Hangul glyphs appear.
const khmer = Kantumruy_Pro({ variable: "--font-khmer", subsets: ["khmer"], display: "swap", preload: false });
const korean = Noto_Sans_KR({ variable: "--font-korean", subsets: ["latin"], display: "swap", preload: false });

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = dictionaries[lang].meta;
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: t.title, template: `%s · ${profile.name}` },
    description: t.description,
    keywords: ["Software Developer", "Cybersecurity", "Next.js", "Spring Boot", "React Native", "Flutter", "Phnom Penh", "Cambodia", profile.name],
    authors: [{ name: profile.name, url: siteConfig.url }],
    creator: profile.name,
    alternates: {
      canonical: `/${lang}`,
      languages: { en: "/en", km: "/km", ko: "/ko", "x-default": "/en" },
    },
    openGraph: {
      type: "website",
      url: `/${lang}`,
      locale: localeMeta[lang].ogLocale,
      title: t.title,
      description: t.description,
      siteName: `${profile.name} — Portfolio`,
    },
    twitter: { card: "summary_large_image", title: t.title, description: t.description },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafc" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1016" },
  ],
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={localeMeta[lang].htmlLang}
      className={`dark ${geistSans.variable} ${geistMono.variable} ${khmer.variable} ${korean.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Applies the saved theme before first paint (no flash). */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh">
        <I18nProvider locale={lang}>
          <ThemeProvider>
            <SmoothScrollProvider>
              <TooltipProvider>
                {children}
                <Toaster position="bottom-right" />
              </TooltipProvider>
            </SmoothScrollProvider>
          </ThemeProvider>
        </I18nProvider>
      </body>
    </html>
  );
}

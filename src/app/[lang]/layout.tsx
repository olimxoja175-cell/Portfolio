import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono, Instrument_Serif, Onest, Playfair_Display } from "next/font/google";
import AppShell from "@/components/AppShell";
import Cursor from "@/components/Cursor";
import Header from "@/components/Header";
import LocaleProvider from "@/components/LocaleProvider";
import { defaultLocale, isLocale, locales } from "@/i18n/config";
import { loadContent } from "@/i18n/load";
import { themeInitScript } from "@/lib/theme";
import "../globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin", "latin-ext", "cyrillic"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin", "latin-ext", "cyrillic"] });
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin", "latin-ext"] });
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
});
// Cyrillic companions, used on Russian pages only (see `:lang(ru)` in globals.css).
const onest = Onest({ variable: "--font-onest", subsets: ["cyrillic"], preload: false });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["cyrillic"], style: ["italic"], preload: false });

const fonts = [geistSans, geistMono, bricolage, instrument, onest, playfair].map((font) => font.variable).join(" ");

const ogLocale = { en: "en_US", uz: "uz_UZ", ru: "ru_RU" } as const;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : defaultLocale;
  const { profile, fullName, ui } = await loadContent(locale);

  const title = `${fullName} · ${profile.title}`;
  const description = ui.seo.description
    .replace("{name}", fullName)
    .replace("{title}", profile.title.toLowerCase())
    .replace("{location}", profile.location)
    .replace("{intro}", profile.intro);

  return {
    metadataBase: new URL(profile.url),
    title: { default: title, template: `%s · ${fullName}` },
    description,
    keywords: [fullName, profile.title, ui.portfolio, profile.location],
    authors: [{ name: fullName, url: profile.url }],
    creator: fullName,
    alternates: {
      canonical: `/${locale}`,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}`])), "x-default": `/${defaultLocale}` },
    },
    openGraph: {
      type: "website",
      url: `/${locale}`,
      siteName: `${fullName} · ${ui.portfolio}`,
      title,
      description,
      locale: ogLocale[locale],
    },
    twitter: { card: "summary_large_image", title, description },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: "#15181e",
  colorScheme: "dark light",
};

// Runs before paint: after a language switch the loading counter is skipped.
const introScript = `try{if(sessionStorage.getItem("lang-switch")!==null)document.documentElement.setAttribute("data-quick-intro","")}catch(e){}`;

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : defaultLocale;
  const content = await loadContent(locale);
  const { profile, contact, fullName, ui } = content;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: fullName,
    jobTitle: profile.title,
    url: `${profile.url}/${locale}`,
    email: `mailto:${contact.email}`,
    address: { "@type": "PostalAddress", addressLocality: profile.location },
    sameAs: [contact.github, contact.linkedin, contact.telegram].flatMap((link) => (link ? [link.href] : [])),
  };

  return (
    <html lang={locale} suppressHydrationWarning className={`${fonts} antialiased`}>
      <body>
        {/* Sets the theme before the first paint, so there is no flash of the wrong one. */}
        <script
          type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: themeInitScript + ";" + introScript }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-fg focus:px-5 focus:py-3 focus:text-bg"
        >
          {ui.skip}
        </a>
        <LocaleProvider content={content}>
          <AppShell>
            <Header />
            <main id="main">{children}</main>
          </AppShell>
        </LocaleProvider>
        <Cursor />
        <script
          type={typeof window === "undefined" ? "application/ld+json" : "text/plain"}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}

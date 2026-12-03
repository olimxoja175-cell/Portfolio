import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import Footer from "@/components/Footer";
import LocaleProvider from "@/components/LocaleProvider";
import Navbar from "@/components/Navbar";
import { defaultLocale, isLocale, locales } from "@/i18n/config";
import { loadContent } from "@/i18n/load";
import "../globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin", "latin-ext", "cyrillic"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin", "latin-ext", "cyrillic"] });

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
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#111310" },
    { media: "(prefers-color-scheme: light)", color: "#f1f2ec" },
  ],
  colorScheme: "dark light",
};

// next-themes inlines a script that sets the theme before the first paint. React only
// warns about <script> rendered on the client, so there it becomes inert text.
const themeScriptProps = { type: typeof window === "undefined" ? "text/javascript" : "text/plain" };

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
    <html lang={locale} suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body>
        <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false} disableTransitionOnChange scriptProps={themeScriptProps}>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-on-accent"
          >
            {ui.skip}
          </a>
          <LocaleProvider content={content}>
            <Navbar />
            <main id="main" tabIndex={-1} className="outline-none">
              {children}
            </main>
            <Footer />
          </LocaleProvider>
        </ThemeProvider>
        <script
          type={typeof window === "undefined" ? "application/ld+json" : "text/plain"}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}

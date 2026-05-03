import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCopy } from "@/lib/copy";
import { isLocale, type Locale } from "@/lib/locale";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { LenisProvider } from "@/components/layout/LenisProvider";
import { CursorRing } from "@/components/layout/CursorRing";
import { StatusBar } from "@/components/layout/StatusBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

type Params = { locale: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const copy = getCopy(raw);
  return {
    title: { absolute: copy.meta.title },
    description: copy.meta.description,
    alternates: {
      canonical: `/${raw}`,
      languages: {
        it: "/it",
        en: "/en",
        "x-default": "/it",
      },
    },
    openGraph: {
      title: copy.meta.title,
      description: copy.meta.description,
      locale: raw === "it" ? "it_IT" : "en_US",
      type: "website",
      siteName: "Agentica Studio",
      url: `https://agentica.studio/${raw}`,
    },
    twitter: {
      card: "summary_large_image",
      title: copy.meta.title,
      description: copy.meta.description,
    },
  };
}

export function generateStaticParams() {
  return [{ locale: "it" }, { locale: "en" }];
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<Params>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const copy = getCopy(locale);

  return (
    <ThemeProvider>
      <LenisProvider>
        <a
          href="#main"
          className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:top-2 focus-visible:left-2 focus-visible:z-[80] focus-visible:bg-[color:var(--color-bg)] focus-visible:px-3 focus-visible:py-2 focus-visible:font-mono focus-visible:text-xs"
        >
          {locale === "it" ? "Vai al contenuto" : "Skip to content"}
        </a>
        <StatusBar copy={copy} />
        <Header locale={locale} copy={copy} />
        <main id="main">{children}</main>
        <Footer locale={locale} copy={copy} />
        <CursorRing />
      </LenisProvider>
    </ThemeProvider>
  );
}

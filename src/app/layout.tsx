import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { geistMono, geistSans } from "@/lib/fonts";
import { themeBootstrapScript } from "@/components/layout/ThemeProvider";
import { isLocale, DEFAULT_LOCALE } from "@/lib/locale";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://agentica.studio"),
  title: {
    default: "Agentica Studio — Studio web boutique a Firenze",
    template: "%s · Agentica Studio",
  },
  applicationName: "Agentica Studio",
  authors: [{ name: "Aleksander Sincic" }],
  creator: "Aleksander Sincic",
  publisher: "Agentica Studio",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f5f2" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0b0e" },
  ],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const headerStore = await headers();
  const pathname = headerStore.get("x-pathname") ?? "/";
  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0] ?? "";
  const lang = isLocale(first) ? first : DEFAULT_LOCALE;

  return (
    <html
      lang={lang}
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrapScript }} />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}

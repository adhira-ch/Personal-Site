import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import SiteHeader from "@/components/SiteHeader";
import ScrollToTop from "@/components/ScrollToTop";
import config from "@/lib/config";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const { metaData } = config;

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  title: {
    default: metaData.authorName,
    template: `%s | ${metaData.authorName}`,
  },
  description: metaData.summary,
  keywords: metaData.keywords,
  authors: [{ name: metaData.authorName }],
  icons: { icon: metaData.icon },
  openGraph: {
    type: "website",
    siteName: metaData.authorName,
    title: metaData.authorName,
    description: metaData.summary,
  },
  twitter: {
    card: "summary",
    title: metaData.authorName,
    description: metaData.summary,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {`
            if (localStorage.theme === 'night' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
              document.documentElement.setAttribute('data-theme', 'night');
            } else {
              document.documentElement.setAttribute('data-theme', 'cmyk');
            }
          `}
        </Script>
      </head>
      <body className={`${inter.className} portfolio-shell`}>
        <a
          href="#main"
          className="absolute bg-info text-info-content px-6 py-2 rounded-br-md translate-x-[-100%] focus-within:translate-x-0 transition-all z-[100]"
        >
          Skip navigation
        </a>
        <SiteHeader />
        <main id="main" className="mx-auto max-w-6xl px-4 pt-24 pb-16">
          {children}
        </main>
        <ScrollToTop />
        <footer className="border-t border-base-content/10 px-4 py-8 mt-4">
          <p className="text-center text-sm text-base-content/60">
            &copy; {new Date().getFullYear()} {metaData.authorName}
            {" · "}
            <a href="/blog/" className="text-primary hover:underline">
              Blog
            </a>
          </p>
        </footer>
      </body>
    </html>
  );
}

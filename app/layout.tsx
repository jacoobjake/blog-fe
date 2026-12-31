import type { Metadata } from "next";
import { Figtree, Playfair_Display } from "next/font/google";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

import "@/styles/globals.css";
import { COOKIE_NAME, SITE, THEME_STORAGE_KEY } from "@/constants";
import InlineScript from "@/components/ui/theme/inline-script";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: process.env.NEXT_PUBLIC_APP_NAME,
  description:
    "The Potato Engineer is Jake's personal site about software engineering, side projects, and everyday life with family and two cats.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The script below sets the visitor's theme. Reading it here from the cookie
    // would stop Next.js from caching any page.
    <html
      suppressHydrationWarning
      lang="en"
      data-theme="light"
      data-scroll-behavior="smooth"
      className={`${figtree.variable} ${playfair.variable} relative motion-safe:scroll-smooth light`}
      style={{ colorScheme: "light" }}
    >
      <head>
        <InlineScript
          html={`
              (function() {
                  try {
                      var theme = null;
                      var stored = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
                      if (stored) {
                          var parsed = JSON.parse(stored);
                          theme = parsed.state && parsed.state.theme;
                      }
                      if (theme !== 'light' && theme !== 'dark') {
                          theme = window.matchMedia('(prefers-color-scheme: dark)').matches
                              ? 'dark'
                              : 'light';
                      }
                      var root = document.documentElement;
                      root.setAttribute('data-theme', theme);
                      root.classList.toggle('dark', theme === 'dark');
                      root.classList.toggle('light', theme === 'light');
                      root.style.colorScheme = theme;
                      document.cookie = ${JSON.stringify(COOKIE_NAME.THEME)} + '=' + theme + '; path=/; max-age=31536000; SameSite=Lax';
                  } catch (_) {}
              })();`}
        />
      </head>
      <body className="bg-background text-foreground relative">{children}</body>
    </html>
  );
}

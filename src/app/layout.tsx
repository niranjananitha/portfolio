import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, JetBrains_Mono, Kalam, Source_Serif_4 } from "next/font/google";
import { content } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import "./globals.css";
import "./islands.css";

const serif = Source_Serif_4({
  variable: "--ff-serif",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const sans = IBM_Plex_Sans({
  variable: "--ff-sans",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--ff-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const hand = Kalam({
  variable: "--ff-hand",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const { site } = content;
const title = `${site.name}, Full Stack and ML Engineer`;
const description = `${site.positioning} ${site.lede[0]}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  authors: [{ name: site.name }],
  openGraph: {
    type: "profile",
    url: "/",
    title,
    description,
    siteName: site.name,
    locale: "en_IN",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name}: full-stack × explainable ML, on a paper background with the NA monogram` }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/brand/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#f3f0e8",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable} ${hand.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}

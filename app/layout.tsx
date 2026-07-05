import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

export const metadata: Metadata = {
  metadataBase: new URL("https://cr7-goals.vercel.app"),
  title: "CR7 | 976 Goals - The Complete Journey",
  description:
    "An interactive cinematic experience tracking Cristiano Ronaldo's 976 career goals across 6 eras. Explore every goal, milestone, and record.",
  keywords: [
    "Cristiano Ronaldo",
    "CR7",
    "goals",
    "football",
    "soccer",
    "statistics",
    "career",
    "976 goals",
    "all-time top scorer",
  ],
  authors: [{ name: "CR7 Goals Tracker" }],
  openGraph: {
    title: "CR7 | 976 Goals - The Complete Journey",
    description:
      "Track every one of Cristiano Ronaldo's 976 career goals. An interactive cinematic experience.",
    type: "website",
    siteName: "CR7 Goals",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Cristiano Ronaldo - 976 Career Goals",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CR7 | 976 Goals - The Complete Journey",
    description:
      "Track every one of Cristiano Ronaldo's 976 career goals.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0f0d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="min-h-screen bg-bg text-white antialiased">
        <LanguageProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-gold focus:text-bg focus:rounded-lg focus:font-heading focus:font-semibold focus:outline-none focus:ring-2 focus:ring-gold-light"
          >
            Skip to content
          </a>
          <div id="main-content">
            {children}
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}

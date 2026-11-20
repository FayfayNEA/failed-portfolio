import type { Metadata } from "next";
import type { Viewport } from "next";
import { Geist } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { NavShell } from "@/components/nav-shell";
import "./globals.css";

// One sans for the whole site: no monospace anywhere.
const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  title: "Failenn Aselta",
  description: "Product designer, design engineer, and design technologist. Research-led work that ships in real code.",
  metadataBase: new URL("https://failennaselta.com"),
  openGraph: {
    title: "Failenn Aselta",
    description: "Product designer, design engineer, and design technologist. Research-led work that ships in real code.",
    url: "https://failennaselta.com",
    siteName: "Failenn Aselta",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Failenn Aselta — Product Designer" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Failenn Aselta",
    description: "Product designer, design engineer, and design technologist. Research-led work that ships in real code.",
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} h-full antialiased`}
    >
      <head>
        <link rel="dns-prefetch" href="//framerusercontent.com" />
        <link rel="preconnect" href="https://framerusercontent.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <NavShell>{children}</NavShell>
        <Analytics />
      </body>
    </html>
  );
}

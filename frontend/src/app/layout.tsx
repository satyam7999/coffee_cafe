import type { Metadata } from "next";
import { Playfair_Display, Inter, Great_Vibes } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import PageLoader from "@/components/PageLoader";
import GrainOverlay from "@/components/GrainOverlay";
import ScrollProgress from "@/components/ScrollProgress";

const fontSerif = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fontScript = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-script",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://coffeecafe.com"),
  title: "Coffee Café — Crafted Coffee. Unforgettable Moments.",
  description: "Experience artisanal micro-lot roasts, velvety espresso extractions, and slow morning coffee culture at Coffee Café in Gwalior, MP.",
  keywords: ["coffee cafe", "specialty coffee", "gwalior cafe", "espresso bar", "artisanal roastery", "cold brew"],
  openGraph: {
    title: "Coffee Café — Crafted Coffee. Unforgettable Moments.",
    description: "Premium digital brand experience for specialty coffee lovers.",
    url: "https://coffeecafe.com",
    siteName: "Coffee Café",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontSerif.variable} ${fontSans.variable} ${fontScript.variable}`}>
      <body className="bg-espresso text-cream antialiased selection:bg-caramel-light selection:text-espresso">
        <PageLoader />
        <CustomCursor />
        <GrainOverlay />
        <ScrollProgress />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

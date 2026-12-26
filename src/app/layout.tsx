import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atelier Foundry — Editorial Web Studio & Component Kit",
  description:
    "Production-grade Next.js, Tailwind v4, and accessible component systems engineered for speed, clarity, and direct conversion.",
  openGraph: {
    title: "Atelier Foundry — Editorial Web Studio & Component Kit",
    description:
      "Fast, accessible, editorial web systems built on Next.js, Tailwind v4, and verified QA gates.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full bg-background text-foreground font-sans selection:bg-[#B8502A]/15 selection:text-[#18181B]">
        {children}
      </body>
    </html>
  );
}

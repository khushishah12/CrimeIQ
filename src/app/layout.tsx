import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Karnataka Police — AI-Powered Crime Intelligence Platform",
  description:
    "Every district has a pattern. Across 30 districts, millions of daily incidents generate data, signals, and patterns that reveal how crime moves across Karnataka.",
  openGraph: {
    title: "Karnataka Police — AI-Powered Crime Intelligence Platform",
    description:
      "Every district has a pattern. Across 30 districts, millions of daily incidents generate data, signals, and patterns that reveal how crime moves across Karnataka.",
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
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#0a0a0f] text-[#f0f0f5] antialiased">
        {children}
      </body>
    </html>
  );
}

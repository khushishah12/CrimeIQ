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
  title: "CrimeIQ — AI-Powered Crime Intelligence Platform",
  description:
    "Every city has a pattern. Millions of daily incidents generate data, signals, and patterns that reveal how crime moves through a city.",
  openGraph: {
    title: "CrimeIQ — AI-Powered Crime Intelligence Platform",
    description:
      "Every city has a pattern. Millions of daily incidents generate data, signals, and patterns that reveal how crime moves through a city.",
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

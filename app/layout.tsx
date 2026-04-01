import type { Metadata } from "next";
import { Syne, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mutarambirwa Joseph | Software & Hardware Engineer",
  description:
    "Results-driven Computer Engineering student with expertise in networking infrastructure, embedded systems, and full-stack development. Skilled in Laravel, React, Next.js, Flutter, and AI-based systems. Based in Kigali, Rwanda.",
  keywords: [
    "Mutarambirwa Joseph",
    "Software Engineer",
    "Hardware Engineer",
    "Network Engineer",
    "Full Stack Developer",
    "Laravel",
    "Next.js",
    "Flutter",
    "Rwanda",
    "Kigali",
    "CCNA",
  ],
  authors: [{ name: "Mutarambirwa Joseph", url: "https://github.com/MUTARAMBIRWAJo" }],
  openGraph: {
    title: "Mutarambirwa Joseph | Software & Hardware Engineer",
    description:
      "Full-stack engineer bridging software and hardware — from enterprise networks to AI-powered mobile apps.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mutarambirwa Joseph | Software & Hardware Engineer",
    description:
      "Full-stack engineer bridging software and hardware — from enterprise networks to AI-powered mobile apps.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-bg-primary text-slate-200 noise-bg antialiased">
        {children}
      </body>
    </html>
  );
}

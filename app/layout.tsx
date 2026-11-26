import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const siteUrl = process.env.SITE_URL?.trim();
const metadataBase = siteUrl ? new URL(siteUrl) : undefined;
const socialImage = {
  url: "/img/portfolio-social.jpg",
  width: 1200,
  height: 630,
  alt: "Lawrence Belik, Network Engineer and Full Stack Developer",
};

export const metadata: Metadata = {
  ...(metadataBase
    ? {
        metadataBase,
        alternates: { canonical: "/" },
      }
    : {}),
  title: "Lawrence Belik | Network Engineer & Full Stack Developer",
  description:
    "Lawrence Belik is a network engineer and full stack developer building secure networks and modern web applications.",
  keywords: [
    "Lawrence Belik",
    "network engineer",
    "full stack developer",
    "IT professional",
    "Next.js portfolio",
  ],
  openGraph: {
    title: "Lawrence Belik | Network Engineer & Full Stack Developer",
    description:
      "Building secure networks, modern web applications.",
    type: "website",
    siteName: "Lawrence Belik Portfolio",
    ...(metadataBase ? { url: "/", images: [socialImage] } : {}),
  },
  twitter: {
    card: metadataBase ? "summary_large_image" : "summary",
    title: "Lawrence Belik | Network Engineer & Full Stack Developer",
    description:
      "Building secure networks, modern web applications.",
    ...(metadataBase ? { images: [socialImage.url] } : {}),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#0B0B0B] text-white">{children}</body>
    </html>
  );
}

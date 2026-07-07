import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { JsonLd } from "@/components/seo/JsonLd";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Apurba — Web3 Community Manager & Ambassador Lead",
  description:
    "Portfolio of Apurba — Web3 Community Manager, Ambassador Lead, Community Moderator, and Content Creator. Experienced in Discord, Telegram moderation, ambassador programs, and blockchain community growth.",
  keywords: [
    "Web3",
    "Community Manager",
    "Ambassador Lead",
    "Discord Moderator",
    "Telegram Moderator",
    "Blockchain",
    "Crypto Marketing",
    "Apurba",
  ],
  authors: [{ name: "Apurba" }],
  creator: "Apurba",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Apurba — Web3 Community Manager & Ambassador Lead",
    description:
      "Passionate Web3 community professional managing blockchain communities, ambassador programs, and driving ecosystem growth.",
    siteName: "Apurba Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Apurba — Web3 Community Manager",
    description:
      "Web3 Community Manager | Ambassador Lead | Community Moderator | Content Creator",
    creator: "@apurbakr3",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} min-h-screen bg-black font-sans text-white antialiased`}
      >
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
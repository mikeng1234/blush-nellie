import type { Metadata } from "next";
import { Noto_Serif, Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const notoSerif = Noto_Serif({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  variable: "--font-noto-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Host Nellie — Professional Event Host & Emcee, Metro Manila",
  description:
    "Looking for a professional event host in the Philippines? Host Nellie brings warmth and expertise to weddings, corporate galas, debuts, and more. Book now!",
  openGraph: {
    title: "Host Nellie — Professional Event Host & Emcee, Metro Manila",
    description:
      "Looking for a professional event host in the Philippines? Host Nellie brings warmth and expertise to weddings, corporate galas, debuts, and more. Book now!",
    type: "website",
    images: [{ url: "/images/hero-bg.png", width: 1200, height: 630, alt: "Host Nellie — Professional Event Host and Emcee in Metro Manila, Philippines" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${notoSerif.variable} ${manrope.variable} ${spaceGrotesk.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

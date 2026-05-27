import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Archivo } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: "Twixy by Aqvital — Unlock The Flavour!",
  description:
    "Twixy by Aqvital is a premium instant refreshment brand with Black Currant and Aam Panna drink mixes crafted for modern India.",
  keywords: ["Twixy", "Aqvital", "drink mix", "instant refreshment", "Black Currant", "Aam Panna", "summer drink"],
  openGraph: {
    title: "Twixy by Aqvital — Unlock The Flavour!",
    description:
      "India's coolest flavour drink mix. Sip the fun and feel the refreshment with Twixy by Aqvital.",
    type: "website",
    locale: "en_IN",
    siteName: "Twixy by Aqvital",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Twixy by Aqvital — Unlock The Flavour!",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Twixy by Aqvital — Unlock The Flavour!",
    description: "Sip. Chill. Repeat. Black Currant and Aam Panna drink mix refreshment.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${jakarta.variable} ${archivo.variable}`}>
      <body className="min-h-screen flex flex-col text-[#F7F8FD]">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Header />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

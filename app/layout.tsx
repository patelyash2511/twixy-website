import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Twixy — Twist. Sip. Repeat.",
  description:
    "Twixy is a pre-mix water beverage with flavor locked inside the cap. Twist to release, swirl to mix, and refresh your day. Available in Black Currant and Aam Panna.",
  keywords: ["Twixy", "pre-mix water", "flavor drink", "twist cap", "Black Currant", "Aam Panna", "healthy beverage"],
  openGraph: {
    title: "Twixy — Twist. Sip. Repeat.",
    description:
      "Pre-mix water beverage with flavor locked inside the cap. Twist to release, swirl to mix, refresh your day.",
    type: "website",
    locale: "en_IN",
    siteName: "Twixy",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Twixy — Twist. Sip. Repeat.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Twixy — Twist. Sip. Repeat.",
    description: "Pre-mix water beverage. Twist to release. Swirl to mix. Sip to refresh.",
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
    <html lang="en" className={`${geistSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#120A1F]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

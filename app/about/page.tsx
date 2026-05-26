import type { Metadata } from "next";
import AboutPageClient from "./AboutPageClient";

export const metadata: Metadata = {
  title: "About — Twixy",
  description: "The story behind Twixy — India's first twist-cap pre-mix water beverage brand. Born from a love of fresh flavor and smarter hydration.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}

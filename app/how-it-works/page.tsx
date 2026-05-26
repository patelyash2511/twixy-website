import type { Metadata } from "next";
import HowItWorksPageClient from "./HowItWorksPageClient";

export const metadata: Metadata = {
  title: "How It Works — Twixy",
  description: "Discover the magic of Twixy's twist-cap technology. Flavor sealed inside the lid, released on twist. Four simple steps to the perfect sip.",
};

export default function HowItWorksPage() {
  return <HowItWorksPageClient />;
}

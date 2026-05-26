import type { Metadata } from "next";
import ContactPageClient from "./ContactPageClient";

export const metadata: Metadata = {
  title: "Contact — Twixy",
  description: "Get in touch with the Twixy team. We'd love to hear from you — distribution inquiries, feedback, partnerships, or just say hello.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}

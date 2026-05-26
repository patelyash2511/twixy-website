"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Camera, MessageCircle } from "lucide-react";
import ContactForm from "@/components/ContactForm";

const contactInfo = [
  { icon: Mail, label: "Email", value: "hello@twixy.in", href: "mailto:hello@twixy.in" },
  { icon: Phone, label: "Phone", value: "+91 98765 43210", href: "tel:+919876543210" },
  { icon: MapPin, label: "Address", value: "Mumbai, Maharashtra, India", href: "#" },
  { icon: Camera, label: "Instagram", value: "@twixy.in", href: "#" },
  { icon: MessageCircle, label: "Twitter", value: "@twixydrinks", href: "#" },
];

export default function ContactPageClient() {
  return (
    <div className="min-h-screen bg-[#120A1F]">
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#0D0218] to-[#120A1F] pt-32 pb-16 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <span className="text-[#35BDF5] text-sm font-bold uppercase tracking-widest">
            Say Hello
          </span>
          <h1
            className="mt-4 text-white font-black leading-tight"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)" }}
          >
            Let&apos;s talk{" "}
            <span className="bg-gradient-to-r from-[#35BDF5] to-[#F5B84B] bg-clip-text text-transparent">
              Twixy
            </span>
          </h1>
          <p className="mt-4 text-white/60 text-lg">
            Whether you&apos;re a distributor, a curious fan, or a potential
            partner — we&apos;d love to hear from you.
          </p>
        </motion.div>
      </section>

      {/* Contact grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left — info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="bg-gradient-to-br from-[#4B1D95] to-[#2D0A4E] rounded-3xl p-8 md:p-10 h-full flex flex-col">
              <h2 className="text-white text-2xl font-black mb-2">
                Contact Information
              </h2>
              <p className="text-white/60 text-sm mb-8">
                Fill in the form or reach us directly.
              </p>

              <div className="space-y-5 flex-1">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center group-hover:bg-[#35BDF5] transition-colors duration-200 flex-shrink-0">
                      <Icon size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="text-white/40 text-xs uppercase tracking-wider">
                        {label}
                      </p>
                      <p className="text-white font-medium text-sm">{value}</p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Decorative quote */}
              <div className="mt-10 pt-8 border-t border-white/10">
                <p className="text-white/50 text-sm italic">
                  &ldquo;Every great drink starts with a great conversation.&rdquo;
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="bg-white/5 rounded-3xl border border-white/10 p-8 md:p-10"
          >
            <h2 className="text-white text-2xl font-black mb-2">
              Send us a message
            </h2>
            <p className="text-white/50 text-sm mb-8">
              We usually respond within 24 hours.
            </p>
            <ContactForm />
          </motion.div>
        </div>
      </section>
    </div>
  );
}

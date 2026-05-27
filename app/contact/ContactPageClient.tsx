"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Camera, MessageCircle } from "lucide-react";
import ContactForm from "@/components/ContactForm";

const contactInfo = [
  { icon: Mail, label: "Email", value: "hello@twixy.in", href: "mailto:hello@twixy.in" },
  { icon: Phone, label: "Phone", value: "+91 98765 43210", href: "tel:+919876543210" },
  { icon: MapPin, label: "Address", value: "Kathwada, Ahmedabad, Gujarat", href: "#" },
  { icon: Camera, label: "Instagram", value: "@twixy.in", href: "#" },
  { icon: MessageCircle, label: "Twitter", value: "@twixydrinks", href: "#" },
];

export default function ContactPageClient() {
  return (
    <div className="min-h-screen pt-28 pb-24">
      <section className="px-4 text-center relative">
        <div className="absolute inset-0 hero-grid opacity-30 pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <span className="kicker">
            Contact Aqvital x Twixy
          </span>
          <h1 className="display-font mt-4 text-white leading-tight" style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)" }}>
            Let&apos;s build the next
            <span className="block bg-gradient-to-r from-[#35BDF5] to-[#F5B84B] bg-clip-text text-transparent">refreshment brand story.</span>
          </h1>
          <p className="mt-4 text-white/60 text-lg">
            Whether you&apos;re a distributor, a curious fan, or a potential
            partner — we&apos;d love to hear from you.
          </p>
        </motion.div>
      </section>

      <section className="container-shell mt-14">
        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="surface-card rounded-3xl p-8 md:p-10 h-full flex flex-col tilt-panel">
              <h2 className="display-font text-white text-2xl mb-2">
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
                    <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center group-hover:bg-[#35BDF5] transition-colors duration-200 flex-shrink-0">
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

              <div className="mt-10 pt-8 border-t border-white/10">
                <p className="text-white/50 text-sm italic">
                  &ldquo;Every strong consumer brand starts with consistent quality and honest communication.&rdquo;
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="surface-card rounded-3xl p-8 md:p-10 tilt-panel-reverse"
          >
            <h2 className="display-font text-white text-2xl mb-2">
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

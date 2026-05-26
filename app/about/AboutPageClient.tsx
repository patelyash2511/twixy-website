"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Droplets, Award, Users, Globe } from "lucide-react";

const milestones = [
  { year: "2024", title: "The Idea", desc: "Frustrated by stale, pre-mixed drinks, our founder asked: what if the flavor stays fresh until you're ready?" },
  { year: "2024", title: "R&D Begins", desc: "Months of research, formulation testing, and the breakthrough twist-cap seal technology." },
  { year: "2025", title: "First Flavors", desc: "Black Currant and Aam Panna emerge as the two hero flavors of the Twixy lineup." },
  { year: "2026", title: "Launch Ready", desc: "Twixy is preparing for its official launch. The twist is coming." },
];

const values = [
  { icon: Droplets, title: "Freshness First", desc: "Every drop should taste like it was just made for you." },
  { icon: Award, title: "Uncompromised Quality", desc: "FSSAI-compliant ingredients, no artificial shortcuts." },
  { icon: Users, title: "Made for India", desc: "Desi flavors, desi spirit, for every Indian occasion." },
  { icon: Globe, title: "Sustainable Future", desc: "Working toward eco-friendly packaging and responsible sourcing." },
];

export default function AboutPageClient() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#120A1F] via-[#2D0A4E] to-[#4B1D95] pt-32 pb-24 px-4 text-center overflow-hidden relative">
        <div className="absolute inset-0">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full opacity-10"
              style={{
                width: 60 + i * 40,
                height: 60 + i * 40,
                left: `${i * 12}%`,
                top: `${20 + i * 8}%`,
                background: i % 2 === 0 ? "#35BDF5" : "#C084FC",
                filter: "blur(20px)",
              }}
              animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
              transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 max-w-3xl mx-auto"
        >
          <span className="text-[#35BDF5] text-sm font-bold uppercase tracking-widest">
            Our Story
          </span>
          <h1
            className="mt-4 text-white font-black leading-tight"
            style={{ fontSize: "clamp(2.5rem, 7vw, 5rem)" }}
          >
            Flavor that{" "}
            <span className="bg-gradient-to-r from-[#F5B84B] to-[#35BDF5] bg-clip-text text-transparent">
              waits for you.
            </span>
          </h1>
          <p className="mt-5 text-white/60 text-lg leading-relaxed">
            Twixy was born from a simple idea: your drink should taste as fresh
            as the moment you want it — not the moment it was made.
          </p>
        </motion.div>
      </section>

      {/* Brand manifesto */}
      <section className="py-20 bg-white px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-[#120A1F] text-3xl md:text-4xl font-black leading-tight mb-6">
                We believe freshness is a{" "}
                <span className="bg-gradient-to-r from-[#4B1D95] to-[#35BDF5] bg-clip-text text-transparent">
                  right, not a compromise.
                </span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Traditional flavored drinks are mixed at the factory, shipped for days,
                stored on shelves — by the time they reach you, the flavor is just a
                memory. We knew there had to be a better way.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Enter Twixy. The flavor concentrate is hermetically sealed inside the
                cap, isolated from the water until the moment you twist. The result? An
                explosion of fresh, vibrant taste every single time.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Starting with two iconic Indian flavors — Bold Black Currant and classic
                Aam Panna — Twixy is on a mission to make hydration exciting again.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="space-y-4"
            >
              <div className="bg-gradient-to-br from-[#4B1D95] to-[#2D0A4E] rounded-3xl p-8 text-white">
                <div className="text-5xl font-black text-[#35BDF5] mb-2">01</div>
                <h3 className="text-xl font-black mb-2">The Twist Cap</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  Our patented-style cap seals flavor inside a micro-chamber that
                  releases only when you rotate it. No leaks. No early mixing.
                </p>
              </div>
              <div className="bg-gradient-to-br from-[#7A3B00] to-[#F28C28] rounded-3xl p-8 text-white">
                <div className="text-5xl font-black text-[#FFF4D8] mb-2">02</div>
                <h3 className="text-xl font-black mb-2">The Flavors</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  Cold-pressed concentrate made from real fruit — no artificial
                  color, no synthetic fragrance. Just real taste.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-[#FFF4D8] px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-[#120A1F] text-3xl font-black">Our Journey</h2>
          </motion.div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#4B1D95] via-[#35BDF5] to-[#F28C28]" />

            <div className="space-y-10">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year + m.title}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`relative flex gap-8 md:gap-0 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  {/* Content */}
                  <div className={`md:w-5/12 pl-16 md:pl-0 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <span className="text-[#35BDF5] text-xs font-bold uppercase tracking-widest">
                      {m.year}
                    </span>
                    <h3 className="text-[#120A1F] font-black text-xl mt-1 mb-2">
                      {m.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{m.desc}</p>
                  </div>

                  {/* Dot */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-[#35BDF5] border-4 border-[#FFF4D8] -translate-x-1/2 top-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#120A1F] px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-white text-3xl font-black">
              What we stand for
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-[#35BDF5]/30 hover:bg-white/8 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-[#35BDF5]/15 flex items-center justify-center mb-4">
                  <Icon size={20} className="text-[#35BDF5]" />
                </div>
                <h3 className="text-white font-bold mb-2">{title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-[#4B1D95] to-[#2D0A4E] text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-white text-3xl font-black mb-5">
            Be part of the Twixy story
          </h2>
          <p className="text-white/60 mb-8 text-lg max-w-xl mx-auto">
            We&apos;re launching soon. Follow our journey and be first in line.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-[#4B1D95] font-bold px-8 py-3.5 rounded-full hover:bg-[#35BDF5] hover:text-white transition-all duration-200"
            >
              Get Notified
            </Link>
            <Link
              href="/products"
              className="border border-white/40 text-white font-bold px-8 py-3.5 rounded-full hover:bg-white/10 transition-all duration-200 inline-flex items-center gap-2"
            >
              Explore Products <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

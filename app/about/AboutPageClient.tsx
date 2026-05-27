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
    <div className="min-h-screen pt-28">
      <section className="relative px-4 pb-20 overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-30" />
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
          className="relative z-10 max-w-4xl mx-auto text-center"
        >
          <span className="kicker">
            About Aqvital and Twixy
          </span>
          <h1 className="display-font mt-5 text-white leading-tight" style={{ fontSize: "clamp(2.5rem, 7vw, 5rem)" }}>
            A modern beverage brand with
            <span className="block bg-gradient-to-r from-[#F5B84B] to-[#35BDF5] bg-clip-text text-transparent">
              Indian flavor roots.
            </span>
          </h1>
          <p className="mt-5 text-white/65 text-lg leading-relaxed max-w-3xl mx-auto">
            Twixy is Aqvital&apos;s instant drink mix brand, designed for people who want quick prep,
            refreshing taste, and reliable quality standards.
          </p>
        </motion.div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="display-font text-white text-3xl md:text-4xl leading-tight mb-6">
                Built for fun moments,
                <span className="block text-[#35BDF5]">summer refreshment, and party vibes.</span>
              </h2>
              <p className="text-white/65 leading-relaxed mb-4">
                Aqvital developed Twixy to blend desi taste familiarity with modern product design.
                The result is a bold, colorful, and easy-to-prepare drink experience.
              </p>
              <p className="text-white/65 leading-relaxed mb-4">
                Starting with Black Currant and Aam Panna, the portfolio reflects both
                playful and culturally rooted flavor choices for Indian consumers.
              </p>
              <p className="text-white/65 leading-relaxed">
                The brand direction is clear: affordable and tasty refreshment with mature quality standards.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="space-y-4"
            >
              <div className="surface-card rounded-3xl p-8 text-white tilt-panel">
                <div className="text-5xl font-black text-[#35BDF5] mb-2">01</div>
                <h3 className="text-xl font-black mb-2">Market-Focused Flavor Design</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  Recipes are built for broad acceptance across age groups,
                  balancing refreshment, sweetness, and aroma.
                </p>
              </div>
              <div className="surface-card rounded-3xl p-8 text-white tilt-panel-reverse">
                <div className="text-5xl font-black text-[#FFF4D8] mb-2">02</div>
                <h3 className="text-xl font-black mb-2">Compliance and Manufacturing</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  Twixy is produced under Aqvital&apos;s registered manufacturing operation,
                  aligning with declared regulatory and quality obligations.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="display-font text-white text-3xl">Our Journey</h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#4B1D95] via-[#35BDF5] to-[#F28C28]/70" />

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
                  <div className={`md:w-5/12 pl-16 md:pl-0 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <span className="text-[#35BDF5] text-xs font-bold uppercase tracking-widest">
                      {m.year}
                    </span>
                    <h3 className="text-white font-black text-xl mt-1 mb-2">
                      {m.title}
                    </h3>
                    <p className="text-white/55 text-sm leading-relaxed">{m.desc}</p>
                  </div>

                  <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-[#35BDF5] border-4 border-[#0A101F] -translate-x-1/2 top-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="display-font text-white text-3xl">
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
                className={`bg-white/[0.05] rounded-2xl p-6 border border-white/12 hover:border-[#35BDF5]/30 hover:bg-white/[0.08] transition-all duration-300 ${i % 2 === 0 ? "tilt-panel" : "tilt-panel-reverse"}`}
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

      <section className="py-20 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="surface-card rounded-3xl max-w-4xl mx-auto p-10"
        >
          <h2 className="display-font text-white text-3xl mb-5">
            Be part of the Twixy story
          </h2>
          <p className="text-white/60 mb-8 text-lg max-w-xl mx-auto">
            We&apos;re scaling thoughtfully. Connect with us for distribution, partnerships, or launch updates.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary">
              Get Notified
            </Link>
            <Link href="/products" className="btn-secondary inline-flex items-center gap-2">
              Explore Products <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

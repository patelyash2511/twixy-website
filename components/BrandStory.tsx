"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Zap, Leaf, Heart } from "lucide-react";

const stats = [
  { value: "0", unit: "cal sugar", label: "Zero Added Sugar" },
  { value: "200", unit: "ml", label: "Perfect Portion" },
  { value: "2", unit: "+", label: "Bold Flavors" },
];

const values = [
  { icon: Zap, title: "Instant Refresh", desc: "Twist and the flavor hits immediately — no waiting." },
  { icon: Leaf, title: "Natural Essence", desc: "Real fruit concentrates sealed fresh in every cap." },
  { icon: Heart, title: "Made in India", desc: "Crafted with desi ingredients for the Indian palate." },
];

export default function BrandStory() {
  return (
    <section className="py-24 bg-[#FFF4D8] relative overflow-hidden">
      {/* Top wave shape */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-white"
        style={{ clipPath: "ellipse(55% 100% at 50% 0%)" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[#F28C28] text-sm font-bold uppercase tracking-widest">
              Our Story
            </span>
            <h2
              className="mt-3 text-[#120A1F] font-black leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              Flavor that waits for{" "}
              <span className="bg-gradient-to-r from-[#F28C28] to-[#4B1D95] bg-clip-text text-transparent">
                you.
              </span>
            </h2>
            <p className="mt-5 text-gray-600 text-base leading-relaxed">
              We believe refreshment should be fresh — not pre-mixed, not stale. That&apos;s why
              Twixy seals the flavor concentrate inside the cap. You get to decide when the flavor
              releases, keeping every sip as vibrant as the first.
            </p>
            <p className="mt-4 text-gray-600 text-base leading-relaxed">
              Born from the streets of India and inspired by the need for a smarter, tastier
              hydration experience, Twixy is the future of flavored water.
            </p>

            {/* Values */}
            <div className="mt-8 space-y-4">
              {values.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Icon size={18} className="text-[#4B1D95]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#120A1F] text-sm">{title}</h4>
                    <p className="text-gray-500 text-sm mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 bg-[#120A1F] text-white font-bold px-7 py-3 rounded-full hover:bg-[#4B1D95] transition-colors duration-200 group"
            >
              Our Full Story
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          {/* Right stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="grid grid-cols-1 gap-6"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-orange-100 flex items-center gap-6"
              >
                <div>
                  <div className="flex items-baseline gap-1">
                    <span
                      className="font-black leading-none"
                      style={{ fontSize: "clamp(2.5rem, 5vw, 3.5rem)", color: i === 0 ? "#4B1D95" : i === 1 ? "#35BDF5" : "#F28C28" }}
                    >
                      {stat.value}
                    </span>
                    <span className="text-gray-400 font-semibold text-sm">{stat.unit}</span>
                  </div>
                  <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
                </div>
              </motion.div>
            ))}

            {/* Quote card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-br from-[#4B1D95] to-[#2D0A4E] rounded-2xl p-6 text-white"
            >
              <p className="text-lg font-bold leading-snug">
                &ldquo;The flavor shouldn&apos;t mix until{" "}
                <span className="text-[#35BDF5]">you say so.</span>&rdquo;
              </p>
              <p className="text-white/50 text-xs mt-3">— Twixy Brand Philosophy</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

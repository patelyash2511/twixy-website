"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Sparkles, RotateCw, RefreshCw, Droplets, ArrowRight } from "lucide-react";
import { howItWorksSteps } from "@/data/products";

const iconMap = { Sparkles, RotateCw, RefreshCw, Droplets };

export default function HowItWorksPageClient() {
  return (
    <div className="min-h-screen pt-28">
      <section className="px-4 text-center pb-16 relative">
        <div className="absolute inset-0 hero-grid opacity-40 pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="kicker">
            The Twixy Method
          </span>
          <h1 className="display-font mt-4 text-white leading-tight" style={{ fontSize: "clamp(2.5rem, 7vw, 5rem)" }}>
            Operational simplicity,
            <span className="block bg-gradient-to-r from-[#35BDF5] to-[#C084FC] bg-clip-text text-transparent">consumer delight.</span>
          </h1>
          <p className="mt-5 text-white/60 text-lg max-w-2xl mx-auto">
            A clean, repeatable process designed for retail clarity: open, mix, and enjoy.
          </p>
        </motion.div>
      </section>

      <section className="px-4 py-2">
        <div className="max-w-3xl mx-auto rounded-3xl overflow-hidden shadow-2xl">
          <div className="relative h-64 md:h-96 bg-gradient-to-br from-[#1A2846] to-[#4B1D95] border border-white/12 rounded-3xl overflow-hidden">
            <Image
              src="/images/how-it-work.jpeg"
              alt="Twixy 4-step process poster"
              fill
              unoptimized
              className="object-contain"
            />
            {/* Fallback overlay text if no image */}
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-white/20 text-sm font-medium">Product poster image</p>
            </div>
          </div>
        </div>
      </section>

      {/* Steps detailed */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-white text-3xl md:text-4xl font-black">
              Sip the magic in{" "}
              <span className="bg-gradient-to-r from-[#4B1D95] to-[#35BDF5] bg-clip-text text-transparent">
                4 easy steps.
              </span>
            </h2>
          </motion.div>

          <div className="space-y-8">
            {howItWorksSteps.map((step, i) => {
              const Icon = iconMap[step.icon as keyof typeof iconMap];
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className={`flex items-center gap-8 ${isEven ? "flex-row tilt-panel" : "flex-row-reverse tilt-panel-reverse"}`}
                >
                  <div
                    className="flex-shrink-0 w-24 h-24 rounded-3xl flex flex-col items-center justify-center shadow-lg"
                      style={{ background: `linear-gradient(135deg, ${step.color}22, ${step.color}44)`, border: `2px solid ${step.color}33` }}
                  >
                    <Icon size={28} style={{ color: step.color }} />
                    <span className="text-xs font-black mt-1" style={{ color: step.color }}>
                      Step {step.step}
                    </span>
                  </div>

                  <div className="flex-1 rounded-2xl border border-white/12 bg-white/[0.04] p-5">
                    <h3 className="text-white text-2xl font-black mb-2">
                      {step.title}
                    </h3>
                    <p className="text-white/60 text-base leading-relaxed">
                      {step.description}
                    </p>
                    <div
                      className="mt-3 h-1 w-16 rounded-full"
                      style={{ background: step.color }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="display-font text-white text-3xl md:text-4xl">
              Why Twixy?{" "}
              <span className="bg-gradient-to-r from-[#F28C28] to-[#4B1D95] bg-clip-text text-transparent">
                Made for real moments
              </span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Fun Moments", desc: "Twixy is made for everyday fun, hangouts, and spontaneous sip breaks.", emoji: "🎉" },
              { title: "Summer Refreshment", desc: "A cooling, fruity drink experience designed for hot days and chilled evenings.", emoji: "🧊" },
              { title: "Party Vibes", desc: "Bring colorful, refreshing flavor energy to house parties and celebrations.", emoji: "🥤" },
              { title: "Desi + Modern Flavors", desc: "From Aam Panna nostalgia to bold Black Currant flair, Twixy blends both worlds.", emoji: "🇮🇳" },
              { title: "Affordable and Tasty", desc: "Great taste, easy prep, and value pricing for all age groups.", emoji: "💛" },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`bg-white/[0.05] rounded-2xl p-6 border border-white/12 ${i % 2 === 0 ? "tilt-panel" : "tilt-panel-reverse"}`}
              >
                <div className="text-4xl mb-4">{item.emoji}</div>
                <h3 className="text-white font-black text-lg mb-2">{item.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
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
          className="max-w-4xl mx-auto surface-card p-10 rounded-3xl"
        >
          <h2 className="display-font text-white text-3xl md:text-4xl mb-5">
            Ready to experience the twist?
          </h2>
          <p className="text-white/50 mb-8 text-lg">
            Explore our two bold flavors — Black Currant and Aam Panna.
          </p>
          <Link
            href="/products"
            className="btn-primary"
          >
            Explore Flavors <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}

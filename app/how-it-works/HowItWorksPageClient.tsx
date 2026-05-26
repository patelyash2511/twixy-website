"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Sparkles, RotateCw, RefreshCw, Droplets, ArrowRight } from "lucide-react";
import { howItWorksSteps } from "@/data/products";

const iconMap = { Sparkles, RotateCw, RefreshCw, Droplets };

export default function HowItWorksPageClient() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#120A1F] via-[#2D0A4E] to-[#4B1D95] pt-32 pb-24 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#35BDF5] text-sm font-bold uppercase tracking-widest">
            The Twixy Method
          </span>
          <h1
            className="mt-4 text-white font-black leading-tight"
            style={{ fontSize: "clamp(2.5rem, 7vw, 5rem)" }}
          >
            How the{" "}
            <span className="bg-gradient-to-r from-[#35BDF5] to-[#C084FC] bg-clip-text text-transparent">
              magic
            </span>{" "}
            works
          </h1>
          <p className="mt-5 text-white/60 text-lg max-w-xl mx-auto">
            Twixy reimagines flavored water by sealing the concentrate inside the
            cap — so you get fresh flavor every single time, on your terms.
          </p>
        </motion.div>
      </section>

      {/* Poster image */}
      <section className="bg-[#120A1F] px-4 py-8">
        <div className="max-w-3xl mx-auto rounded-3xl overflow-hidden shadow-2xl">
          <div className="relative h-64 md:h-96 bg-gradient-to-br from-[#2D0A4E] to-[#4B1D95]">
            <Image
              src="/images/how-it-works-poster.svg"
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
      <section className="py-24 bg-white px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-[#120A1F] text-3xl md:text-4xl font-black">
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
                  className={`flex items-center gap-8 ${isEven ? "flex-row" : "flex-row-reverse"}`}
                >
                  {/* Icon block */}
                  <div
                    className="flex-shrink-0 w-24 h-24 rounded-3xl flex flex-col items-center justify-center shadow-lg"
                    style={{ background: `linear-gradient(135deg, ${step.color}22, ${step.color}44)`, border: `2px solid ${step.color}33` }}
                  >
                    <Icon size={28} style={{ color: step.color }} />
                    <span className="text-xs font-black mt-1" style={{ color: step.color }}>
                      Step {step.step}
                    </span>
                  </div>

                  {/* Text */}
                  <div className="flex-1">
                    <h3 className="text-[#120A1F] text-2xl font-black mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-500 text-base leading-relaxed">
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

      {/* Why it's better */}
      <section className="py-24 bg-[#FFF4D8] px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-[#120A1F] text-3xl md:text-4xl font-black">
              Why Twixy is{" "}
              <span className="bg-gradient-to-r from-[#F28C28] to-[#4B1D95] bg-clip-text text-transparent">
                different
              </span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Always Fresh", desc: "No pre-mixing means no stale flavor. Every Twixy is as fresh as the moment you twist.", emoji: "🌿" },
              { title: "No Additives", desc: "The sealed cap keeps flavor clean without extra preservatives in the water.", emoji: "✨" },
              { title: "Personalized", desc: "Love stronger flavor? Twist halfway. Prefer lighter? Add a splash of extra water.", emoji: "🎯" },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-orange-100"
              >
                <div className="text-4xl mb-4">{item.emoji}</div>
                <h3 className="text-[#120A1F] font-black text-lg mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#120A1F] text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-white text-3xl md:text-4xl font-black mb-5">
            Ready to experience the twist?
          </h2>
          <p className="text-white/50 mb-8 text-lg">
            Explore our two bold flavors — Black Currant and Aam Panna.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#35BDF5] to-[#4B1D95] text-white font-bold px-8 py-4 rounded-full hover:scale-105 transition-transform duration-200"
          >
            Explore Flavors <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}

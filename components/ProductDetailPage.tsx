"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Check, Droplets, ArrowLeft } from "lucide-react";
import type { Product } from "@/data/products";

export default function ProductDetailPage({ product }: { product: Product }) {
  const isBlackCurrant = product.id === "black-currant";

  return (
    <div className="min-h-screen">
      <section
        className="relative min-h-screen flex items-center overflow-hidden pt-24"
        style={{
          background: isBlackCurrant
            ? "linear-gradient(135deg, #0B1122, #1C2750 40%, #4B1D95 80%, #10182E)"
            : "linear-gradient(135deg, #1C1310, #5A2F10 40%, #BE6A1E 80%, #2A1A11)",
        }}
      >
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full opacity-20"
              style={{
                width: 100 + i * 60,
                height: 100 + i * 60,
                left: `${i * 18}%`,
                top: `${10 + i * 12}%`,
                background: isBlackCurrant ? "#9B59B6" : "#F5B84B",
                filter: "blur(40px)",
              }}
              animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
              transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
        </div>

        <div className="container-shell relative py-20">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-12 transition-colors group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            All Products
          </Link>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex justify-center"
            >
              <div className="relative rounded-[2rem] border border-white/15 bg-white/[0.04] p-6 md:p-8 w-full max-w-md">
                <div
                  className="absolute inset-0 rounded-full blur-3xl opacity-30"
                  style={{
                    background: isBlackCurrant
                      ? "radial-gradient(circle, #9B59B6, transparent)"
                      : "radial-gradient(circle, #F5B84B, transparent)",
                  }}
                />
                <motion.div
                  animate={{ y: [0, -16, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="relative w-52 md:w-72 h-80 md:h-[440px]"
                >
                  <Image
                    src={product.bottleImage}
                    alt={`Twixy ${product.name}`}
                    fill
                    unoptimized
                    className="object-contain drop-shadow-[0_22px_38px_rgba(0,0,0,0.45)]"
                    priority
                  />
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              <span
                className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                style={{
                  background: isBlackCurrant ? "rgba(53,189,245,0.15)" : "rgba(255,244,216,0.15)",
                  color: isBlackCurrant ? "#35BDF5" : "#FFF4D8",
                }}
              >
                {product.volume} • Pre-Mix Water Beverage
              </span>
              <h1
                className="mt-4 display-font text-white leading-tight"
                style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)" }}
              >
                {product.productName}
              </h1>
              <p
                className="text-lg font-semibold mt-1"
                style={{ color: isBlackCurrant ? "#C084FC" : "#F5B84B" }}
              >
                {product.tagline}
              </p>
              <p className="mt-5 text-white/70 text-base leading-relaxed">
                {product.longDescription}
              </p>

              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5">
                  <h3 className="text-white font-bold text-sm uppercase tracking-wide mb-3">
                    Taste Profile
                  </h3>
                  <ul className="space-y-2">
                    {product.tasteProfile.map((item) => (
                      <li key={item} className="text-white/75 text-sm leading-relaxed flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-white/70" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5">
                  <h3 className="text-white font-bold text-sm uppercase tracking-wide mb-3">
                    Key Features
                  </h3>
                  <ul className="space-y-2">
                    {product.keyFeatures.map((item) => (
                      <li key={item} className="text-white/75 text-sm leading-relaxed flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-white/70" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 font-bold px-8 py-4 rounded-full text-sm hover:scale-105 transition-transform duration-200"
                style={{
                  background: isBlackCurrant
                    ? "linear-gradient(135deg, #35BDF5, #4B1D95)"
                    : "linear-gradient(135deg, #F28C28, #F5B84B)",
                  color: "#fff",
                }}
              >
                Coming Soon — Notify Me
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="border-y border-white/10 bg-[#0E162D]/80 overflow-hidden py-2">
        <div className="marquee-track">
          {[product.name.toUpperCase(), "INSTANT DRINK MIX", "SUMMER READY", "BOLD TASTE", "AQVITAL QUALITY", "TWIXY"].map((item, idx) => (
            <span key={`${item}-${idx}`} className="whitespace-nowrap text-sm font-semibold text-white/70 px-5">
              {item}
            </span>
          ))}
          {[product.name.toUpperCase(), "INSTANT DRINK MIX", "SUMMER READY", "BOLD TASTE", "AQVITAL QUALITY", "TWIXY"].map((item, idx) => (
            <span key={`${item}-dup-${idx}`} className="whitespace-nowrap text-sm font-semibold text-white/70 px-5">
              {item}
            </span>
          ))}
        </div>
      </div>

      <section className="py-20 px-4" style={{ background: isBlackCurrant ? "#0E162C" : "#201611" }}>
        <div className="max-w-4xl mx-auto text-center surface-card p-8 md:p-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span
              className="text-sm font-bold uppercase tracking-widest"
              style={{ color: isBlackCurrant ? "#35BDF5" : "#F5B84B" }}
            >
              Flavor Story
            </span>
            <h2 className="mt-3 display-font text-white text-3xl md:text-4xl mb-6">
              The origin of every sip
            </h2>
            <p className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto">
              {product.flavorStory}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-4" style={{ background: isBlackCurrant ? "#0C1428" : "#221710" }}>
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span
              className="text-sm font-bold uppercase tracking-widest"
              style={{ color: isBlackCurrant ? "#35BDF5" : "#F5B84B" }}
            >
              What&apos;s Inside
            </span>
            <h2 className="mt-3 display-font text-white text-3xl">
              Clean ingredients. Real flavor.
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {product.ingredients.map((ingredient, i) => (
              <motion.div
                key={ingredient}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`flex items-center gap-3 bg-white/[0.05] rounded-xl p-4 border border-white/12 ${i % 2 === 0 ? "tilt-panel" : "tilt-panel-reverse"}`}
              >
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: isBlackCurrant ? "#35BDF5" : "#F28C28" }}
                >
                  <Check size={12} className="text-white" />
                </div>
                <span className="text-white/80 text-sm font-medium">{ingredient}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4" style={{ background: isBlackCurrant ? "#0F1730" : "#1E140E" }}>
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span
                className="text-sm font-bold uppercase tracking-widest"
                style={{ color: isBlackCurrant ? "#35BDF5" : "#F5B84B" }}
              >
                Nutrition Facts
              </span>
              <h2 className="mt-3 display-font text-white text-3xl mb-8">
                What you&apos;re drinking
              </h2>
              <div className="bg-white/[0.05] rounded-2xl border border-white/12 overflow-hidden">
                {product.facts.map((fact, i) => (
                  <div
                    key={fact.label}
                    className={`flex items-center justify-between px-5 py-3.5 ${i !== product.facts.length - 1 ? "border-b border-white/10" : ""}`}
                  >
                    <span className="text-white/60 text-sm">{fact.label}</span>
                    <span className="text-white font-bold text-sm">{fact.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="relative h-80 rounded-2xl overflow-hidden border border-white/12 bg-white/[0.04]"
            >
              <Image
                src={product.nutritionImage}
                alt={`${product.name} Nutrition Label`}
                fill
                unoptimized
                className="object-contain"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4" style={{ background: isBlackCurrant ? "#0D1426" : "#241810" }}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span
              className="text-sm font-bold uppercase tracking-widest"
              style={{ color: isBlackCurrant ? "#35BDF5" : "#F5B84B" }}
            >
              How To Use
            </span>
            <h2 className="mt-3 display-font text-white text-3xl mb-10">
              Simple as 1-2-3
            </h2>

            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { num: "1", title: "Twist the cap", desc: "Rotate to break the seal and release the flavor essence." },
                { num: "2", title: "Swirl & Mix", desc: "Shake or swirl the bottle until the flavor blends completely." },
                { num: "3", title: "Chill & Sip", desc: "Drink cold for best taste. Refresh anywhere, anytime." },
              ].map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`bg-white/[0.05] rounded-2xl p-6 border border-white/12 text-center ${i % 2 === 0 ? "tilt-panel" : "tilt-panel-reverse"}`}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-black text-white mx-auto mb-4"
                    style={{ background: isBlackCurrant ? "#4B1D95" : "#F28C28" }}
                  >
                    {step.num}
                  </div>
                  <h3 className="text-white font-bold mb-2">{step.title}</h3>
                  <p className="text-white/50 text-sm">{step.desc}</p>
                </motion.div>
              ))}
            </div>

            <Link
              href="/contact"
              className="mt-10 inline-flex items-center gap-2 font-bold px-8 py-4 rounded-full text-sm"
              style={{
                background: isBlackCurrant
                  ? "linear-gradient(135deg, #35BDF5, #4B1D95)"
                  : "linear-gradient(135deg, #F28C28, #F5B84B)",
                color: "#fff",
              }}
            >
              <Droplets size={18} />
              Coming Soon — Get Notified
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

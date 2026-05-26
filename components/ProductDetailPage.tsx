"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Check, Droplets, ArrowLeft } from "lucide-react";
import type { Product } from "@/data/products";

export default function ProductDetailPage({ product }: { product: Product }) {
  const isBlackCurrant = product.id === "black-currant";

  return (
    <div
      className="min-h-screen"
      style={{ background: isBlackCurrant ? "#0D0218" : "#1A0800" }}
    >
      {/* Hero */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden pt-20"
        style={{
          background: isBlackCurrant
            ? "linear-gradient(135deg, #0D0218, #2D0A4E 40%, #4B1D95 80%, #120A1F)"
            : "linear-gradient(135deg, #1A0800, #7A3B00 40%, #F28C28 80%, #F5B84B)",
        }}
      >
        {/* Animated background blobs */}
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

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          {/* Back button */}
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-12 transition-colors group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            All Products
          </Link>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Bottle */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex justify-center"
            >
              <div className="relative">
                {/* Glow ring */}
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
                    className="object-contain drop-shadow-2xl"
                    priority
                  />
                </motion.div>
              </div>
            </motion.div>

            {/* Info */}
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
                className="mt-4 text-white font-black leading-tight"
                style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)" }}
              >
                {product.name}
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

      {/* Flavor Story */}
      <section className="py-20 px-4" style={{ background: isBlackCurrant ? "#0D0218" : "#1A0800" }}>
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
              Flavor Story
            </span>
            <h2 className="mt-3 text-white text-3xl md:text-4xl font-black mb-6">
              The origin of every sip
            </h2>
            <p className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto">
              {product.flavorStory}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Ingredients */}
      <section className="py-20 px-4" style={{ background: isBlackCurrant ? "#120820" : "#1F0A00" }}>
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
            <h2 className="mt-3 text-white text-3xl font-black">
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
                className="flex items-center gap-3 bg-white/5 rounded-xl p-4 border border-white/10"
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

      {/* Nutrition Facts */}
      <section className="py-20 px-4" style={{ background: isBlackCurrant ? "#0D0218" : "#1A0800" }}>
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Facts table */}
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
              <h2 className="mt-3 text-white text-3xl font-black mb-8">
                What you&apos;re drinking
              </h2>
              <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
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

            {/* Nutrition image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="relative h-80 rounded-2xl overflow-hidden"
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

      {/* How to use */}
      <section className="py-20 px-4" style={{ background: isBlackCurrant ? "#120820" : "#1F0A00" }}>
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
            <h2 className="mt-3 text-white text-3xl font-black mb-10">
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
                  className="bg-white/5 rounded-2xl p-6 border border-white/10 text-center"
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

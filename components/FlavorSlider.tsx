"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { products } from "@/data/products";

function ProductCard({ product, index }: { product: (typeof products)[0]; index: number }) {
  const isPurple = product.id === "black-currant";

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -8 }}
      className="group relative rounded-3xl overflow-hidden flex flex-col"
      style={{
        background: isPurple
          ? "linear-gradient(145deg, #1A0535, #2D0A4E, #4B1D95)"
          : "linear-gradient(145deg, #7A3B00, #C2580D, #F28C28)",
      }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: isPurple
            ? "radial-gradient(circle at 50% 30%, rgba(107,33,168,0.5), transparent 70%)"
            : "radial-gradient(circle at 50% 30%, rgba(242,140,40,0.5), transparent 70%)",
        }}
      />

      {/* Bottle image area */}
      <div className="relative h-72 md:h-80 flex items-end justify-center overflow-hidden">
        {/* Splash circle */}
        <div
          className="absolute bottom-0 w-48 h-48 rounded-full blur-3xl opacity-40 group-hover:opacity-60 transition-opacity duration-500"
          style={{ background: isPurple ? "#9B59B6" : "#F5B84B" }}
        />

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3.5 + index, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-10 h-64 w-36 md:w-44"
        >
          <Image
            src={product.bottleImage}
            alt={`Twixy ${product.name}`}
            fill
            unoptimized
            className="object-contain drop-shadow-2xl"
          />
        </motion.div>

        {/* Bubbles */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-white/30"
            style={{
              width: 8 + i * 4,
              height: 8 + i * 4,
              left: `${20 + i * 15}%`,
              bottom: `${10 + i * 8}%`,
            }}
            animate={{ y: [0, -40, 0], opacity: [0.4, 0.8, 0.4] }}
            transition={{
              duration: 2 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Card content */}
      <div className="relative z-10 p-6 md:p-8">
        <div className="flex items-center gap-2 mb-2">
          <span
            className="text-xs font-bold uppercase tracking-widest px-2 py-0.5 rounded-full"
            style={{
              background: isPurple ? "rgba(53,189,245,0.15)" : "rgba(245,184,75,0.15)",
              color: isPurple ? "#35BDF5" : "#F5B84B",
              border: `1px solid ${isPurple ? "rgba(53,189,245,0.3)" : "rgba(245,184,75,0.3)"}`,
            }}
          >
            {product.volume}
          </span>
        </div>

        <h3 className="text-white text-2xl font-black mb-2">{product.name}</h3>
        <p className="text-white/60 text-sm leading-relaxed mb-6">
          {product.description}
        </p>

        <Link
          href={`/products/${product.slug}`}
          className="inline-flex items-center gap-2 font-bold text-sm group/btn"
          style={{ color: isPurple ? "#35BDF5" : "#F5B84B" }}
        >
          View Flavor
          <ArrowRight
            size={16}
            className="group-hover/btn:translate-x-1 transition-transform duration-200"
          />
        </Link>
      </div>
    </motion.div>
  );
}

export default function FlavorSlider() {
  return (
    <section className="py-24 bg-[#0D0520] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#35BDF5] text-sm font-bold uppercase tracking-widest">
            Our Flavors
          </span>
          <h2 className="mt-3 text-white font-black leading-tight" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
            Pick Your{" "}
            <span className="bg-gradient-to-r from-[#9B59B6] to-[#35BDF5] bg-clip-text text-transparent">
              Vibe
            </span>
          </h2>
          <p className="mt-4 text-white/50 max-w-lg mx-auto text-base">
            Two bold flavors. One magic cap. Zero compromise on taste.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#35BDF5] to-[#4B1D95] text-white font-bold px-8 py-3.5 rounded-full hover:shadow-lg hover:shadow-blue-500/30 hover:scale-105 transition-all duration-200"
          >
            See All Products <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

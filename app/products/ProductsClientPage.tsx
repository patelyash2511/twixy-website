"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { products as ProductsType } from "@/data/products";

export default function ProductsClientPage({
  products,
}: {
  products: typeof ProductsType;
}) {
  return (
    <div className="min-h-screen bg-[#0D0520] pt-24">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#35BDF5] text-sm font-bold uppercase tracking-widest">
            Our Products
          </span>
          <h1
            className="mt-3 text-white font-black leading-tight"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
          >
            Choose Your{" "}
            <span className="bg-gradient-to-r from-[#35BDF5] to-[#F5B84B] bg-clip-text text-transparent">
              Flavor
            </span>
          </h1>
          <p className="mt-5 text-white/50 max-w-xl mx-auto text-lg">
            Two iconic Indian flavors, sealed fresh inside the twist cap. Ready
            to release whenever you are.
          </p>
        </motion.div>
      </div>

      {/* Products grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid md:grid-cols-2 gap-8">
          {products.map((product, i) => {
            const isBlackCurrant = product.id === "black-currant";
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                className="group relative rounded-3xl overflow-hidden"
                style={{
                  background: isBlackCurrant
                    ? "linear-gradient(145deg, #1A0535, #2D0A4E, #4B1D95)"
                    : "linear-gradient(145deg, #7A3B00, #C2580D, #F28C28)",
                }}
              >
                {/* Bottle showcase */}
                <div className="relative h-80 flex items-center justify-center overflow-hidden">
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      background: isBlackCurrant
                        ? "radial-gradient(circle, #9B59B6 0%, transparent 70%)"
                        : "radial-gradient(circle, #F5B84B 0%, transparent 70%)",
                    }}
                  />
                  <motion.div
                    animate={{ y: [0, -12, 0] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                    className="relative h-64 w-40 z-10"
                  >
                    <Image
                      src={product.bottleImage}
                      alt={`Twixy ${product.name}`}
                      fill
                      unoptimized
                      className="object-contain drop-shadow-2xl"
                    />
                  </motion.div>
                </div>

                {/* Info */}
                <div className="p-8">
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                      style={{
                        background: isBlackCurrant ? "rgba(53,189,245,0.15)" : "rgba(245,184,75,0.15)",
                        color: isBlackCurrant ? "#35BDF5" : "#F5B84B",
                      }}
                    >
                      {product.volume}
                    </span>
                  </div>
                  <h2 className="text-white text-3xl font-black mb-1">{product.name}</h2>
                  <p className="text-white/50 font-medium mb-4">{product.tagline}</p>
                  <p className="text-white/60 text-sm leading-relaxed mb-6">
                    {product.description}
                  </p>
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center gap-2 text-white font-bold py-3 px-6 rounded-full border border-white/20 hover:bg-white/10 transition-all duration-200 group/link"
                  >
                    Explore Flavor
                    <ArrowRight
                      size={16}
                      className="group-hover/link:translate-x-1 transition-transform"
                    />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Coming soon banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center bg-gradient-to-r from-[#35BDF5]/10 via-white/5 to-[#F5B84B]/10 rounded-3xl p-12 border border-white/10"
        >
          <p className="text-[#35BDF5] text-sm font-bold uppercase tracking-widest mb-3">
            More Coming Soon
          </p>
          <h3 className="text-white text-3xl font-black mb-4">
            New flavors are brewing ✨
          </h3>
          <p className="text-white/50 mb-6">
            Sign up to be the first to know when new Twixy flavors launch.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-[#120A1F] font-bold px-7 py-3 rounded-full hover:bg-[#35BDF5] hover:text-white transition-all duration-200"
          >
            Notify Me <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

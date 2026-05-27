"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import type { products as ProductsType } from "@/data/products";

export default function ProductsClientPage({
  products,
}: {
  products: typeof ProductsType;
}) {
  return (
    <div className="min-h-screen pt-28 pb-24">
      <div className="container-shell text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="kicker inline-flex items-center">
            <Sparkles size={12} className="mr-1.5" /> Twixy Product Portfolio
          </span>
          <h1 className="display-font mt-4 text-white leading-tight" style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}>
            Choose your refreshment style.
          </h1>
          <p className="mt-5 text-white/60 max-w-2xl mx-auto text-lg">
            Premium drink mixes from Aqvital, designed for quick prep, bold flavor, and a market-ready brand presence.
          </p>
        </motion.div>
      </div>

      <div className="container-shell mt-14">
        <div className="grid gap-8">
          {products.map((product, i) => {
            const isBlackCurrant = product.id === "black-currant";
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                className={`group relative rounded-[1.8rem] overflow-hidden border border-white/15 ${i % 2 === 0 ? "tilt-panel" : "tilt-panel-reverse"}`}
                style={{
                  background: isBlackCurrant
                    ? "linear-gradient(145deg, #101A36, #2E2369, #4B1D95)"
                    : "linear-gradient(145deg, #2A1B14, #6C3713, #C76F1F)",
                }}
              >
                <div className="grid md:grid-cols-[0.36fr_0.64fr] items-stretch">
                  <div className="relative min-h-[270px] md:min-h-[330px] flex items-center justify-center overflow-hidden">
                    <div
                      className="absolute inset-0 opacity-25"
                      style={{
                        background: isBlackCurrant
                          ? "radial-gradient(circle, #9B59B6 0%, transparent 70%)"
                          : "radial-gradient(circle, #F5B84B 0%, transparent 70%)",
                      }}
                    />
                    <motion.div
                      animate={{ y: [0, -12, 0] }}
                      transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                      className="relative h-56 w-32 md:h-64 md:w-40 z-10"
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

                  <div className="p-7 md:p-8 border-t md:border-t-0 md:border-l border-white/12">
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
                      <span className="text-white/35 text-xs uppercase tracking-widest">SKU {i + 1}</span>
                    </div>
                    <h2 className="display-font text-white text-3xl md:text-4xl mb-1">{product.name}</h2>
                    <p className="text-white/70 font-semibold mb-4">{product.tagline}</p>
                    <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-2xl">
                      {product.description}
                    </p>
                    <div className="grid sm:grid-cols-2 gap-3 mb-6">
                      {product.tasteProfile.map((item) => (
                        <div key={item} className="text-white/75 text-xs rounded-lg border border-white/15 bg-white/[0.05] px-3 py-2">
                          {item}
                        </div>
                      ))}
                    </div>
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-2 text-white font-bold py-3 px-6 rounded-full border border-white/22 hover:bg-white/10 transition-all duration-200 group/link"
                    >
                      Explore Flavor
                      <ArrowRight
                        size={16}
                        className="group-hover/link:translate-x-1 transition-transform"
                      />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center rounded-3xl p-12 border border-white/12 bg-white/[0.04]"
        >
          <p className="text-[#35BDF5] text-sm font-bold uppercase tracking-widest mb-3">
            More Coming Soon
          </p>
          <h3 className="display-font text-white text-3xl mb-4">
            New flavors are in development.
          </h3>
          <p className="text-white/55 mb-6">
            Sign up to be the first to know when new Twixy flavors launch.
          </p>
          <Link
            href="/contact"
            className="btn-primary"
          >
            Notify Me <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

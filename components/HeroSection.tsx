"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

function FloatingBubbles({ side }: { side: "left" | "right" }) {
  const colors =
    side === "left"
      ? ["#9B59B6", "#6B21A8", "#35BDF5", "#C084FC"]
      : ["#F28C28", "#F5B84B", "#FFF4D8", "#FB923C"];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 10 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full opacity-30"
          style={{
            width: Math.random() * 60 + 10,
            height: Math.random() * 60 + 10,
            left: `${Math.random() * 90}%`,
            top: `${Math.random() * 100}%`,
            background: colors[i % colors.length],
          }}
          animate={{
            y: [0, -80, 0],
            opacity: [0.2, 0.5, 0.2],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 3 + Math.random() * 4,
            delay: Math.random() * 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Split Background */}
      <div className="absolute inset-0 flex">
        {/* Left — Black Currant */}
        <div className="w-1/2 bg-gradient-to-br from-[#120A1F] via-[#2D0A4E] to-[#4B1D95] relative">
          <FloatingBubbles side="left" />
          {/* Radial glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_40%,_rgba(75,29,149,0.6)_0%,_transparent_70%)]" />
        </div>
        {/* Right — Aam Panna */}
        <div className="w-1/2 bg-gradient-to-bl from-[#7A3B00] via-[#F28C28] to-[#F5B84B] relative">
          <FloatingBubbles side="right" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_40%_40%,_rgba(242,140,40,0.5)_0%,_transparent_70%)]" />
        </div>
      </div>

      {/* Center divider glow */}
      <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1 bg-gradient-to-b from-transparent via-white/30 to-transparent z-10" />

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center min-h-screen px-4 pt-24 pb-16">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 px-4 py-1.5 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white/90 text-xs font-semibold tracking-widest uppercase"
        >
          ✦ Pre-Mix Water Beverage ✦
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center text-white font-black leading-none tracking-tight"
          style={{ fontSize: "clamp(3rem, 10vw, 7rem)" }}
        >
          Twist.{" "}
          <span className="bg-gradient-to-r from-[#35BDF5] to-[#C084FC] bg-clip-text text-transparent">
            Sip.
          </span>{" "}
          Repeat.
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-5 text-center text-white/70 max-w-xl text-base md:text-lg leading-relaxed"
        >
          Pre-mix water beverage with flavor locked in the cap. Twist to
          release, swirl to mix, and refresh your day.
        </motion.p>

        {/* Bottle images */}
        <div className="relative flex items-end justify-center gap-4 md:gap-8 mt-8 mb-8">
          {/* Black Currant Bottle */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, type: "spring", stiffness: 80 }}
            className="relative"
          >
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="relative w-36 md:w-48 h-64 md:h-80">
                <Image
                  src="/images/black-currant-bottle.svg"
                  alt="Twixy Black Currant"
                  fill
                  unoptimized
                  className="object-contain drop-shadow-2xl"
                  priority
                />
              </div>
              {/* Glow under bottle */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-6 bg-purple-500/40 blur-xl rounded-full" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="absolute -top-4 -right-3 bg-[#4B1D95] text-white text-xs font-bold px-2.5 py-1 rounded-full border border-purple-400/40"
            >
              Black Currant
            </motion.div>
          </motion.div>

          {/* Center Twixy badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center flex-shrink-0 mb-8 shadow-xl"
          >
            <span className="text-white font-black text-sm md:text-base">+</span>
          </motion.div>

          {/* Aam Panna Bottle */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, type: "spring", stiffness: 80 }}
            className="relative"
          >
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            >
              <div className="relative w-36 md:w-48 h-64 md:h-80">
                <Image
                  src="/images/aam-panna-bottle.svg"
                  alt="Twixy Aam Panna"
                  fill
                  unoptimized
                  className="object-contain drop-shadow-2xl"
                  priority
                />
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-6 bg-orange-500/40 blur-xl rounded-full" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 }}
              className="absolute -top-4 -left-3 bg-[#F28C28] text-white text-xs font-bold px-2.5 py-1 rounded-full border border-orange-400/40"
            >
              Aam Panna
            </motion.div>
          </motion.div>
        </div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <Link
            href="/products"
            className="bg-white text-[#120A1F] font-bold px-8 py-3.5 rounded-full text-sm hover:bg-[#35BDF5] hover:text-white transition-all duration-200 hover:scale-105 shadow-lg"
          >
            Explore Flavors
          </Link>
          <Link
            href="/how-it-works"
            className="border border-white/40 text-white font-bold px-8 py-3.5 rounded-full text-sm hover:bg-white/10 hover:border-white transition-all duration-200 backdrop-blur-sm"
          >
            How It Works →
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-white/40"
          >
            <ChevronDown size={24} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

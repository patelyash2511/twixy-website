"use client";

import { motion } from "framer-motion";
import { Sparkles, RotateCw, RefreshCw, Droplets } from "lucide-react";
import { howItWorksSteps } from "@/data/products";

const iconMap = {
  Sparkles,
  RotateCw,
  RefreshCw,
  Droplets,
};

export default function HowItWorksSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#35BDF5]/5 to-transparent rounded-full" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-[#4B1D95]/5 to-transparent rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#4B1D95] text-sm font-bold uppercase tracking-widest">
            The Process
          </span>
          <h2
            className="mt-3 text-[#120A1F] font-black leading-tight"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
          >
            Sip the magic in{" "}
            <span className="bg-gradient-to-r from-[#4B1D95] to-[#35BDF5] bg-clip-text text-transparent">
              4 easy steps.
            </span>
          </h2>
          <p className="mt-4 text-gray-500 max-w-lg mx-auto text-base">
            No mixing needed before purchase. Just twist, swirl, and sip fresh every time.
          </p>
        </motion.div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {howItWorksSteps.map((step, index) => {
            const Icon = iconMap[step.icon as keyof typeof iconMap];

            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="group relative"
              >
                {/* Connector line (desktop) */}
                {index < howItWorksSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-px bg-gradient-to-r from-gray-200 to-transparent z-0 -translate-x-6" />
                )}

                <div className="relative z-10 bg-white rounded-2xl p-6 border border-gray-100 hover:border-[#35BDF5]/30 hover:shadow-xl hover:shadow-blue-100/50 transition-all duration-300 h-full flex flex-col">
                  {/* Step number */}
                  <div className="flex items-start justify-between mb-4">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ background: `${step.color}18`, color: step.color }}
                    >
                      <Icon size={22} />
                    </motion.div>
                    <span
                      className="text-4xl font-black opacity-10"
                      style={{ color: step.color }}
                    >
                      {step.step}
                    </span>
                  </div>

                  <h3 className="text-[#120A1F] font-black text-lg mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed flex-1">
                    {step.description}
                  </p>

                  {/* Bottom accent */}
                  <div
                    className="mt-4 h-1 rounded-full w-0 group-hover:w-full transition-all duration-500"
                    style={{ background: `linear-gradient(90deg, ${step.color}, transparent)` }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

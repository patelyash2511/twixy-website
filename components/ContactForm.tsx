"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-16 text-center"
      >
        <CheckCircle size={56} className="text-[#35BDF5] mb-4" />
        <h3 className="text-2xl font-black text-white mb-2">You&apos;re on the list!</h3>
        <p className="text-white/60">We&apos;ll notify you as soon as Twixy launches. Stay fresh!</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-white/70 text-xs font-semibold mb-1.5 uppercase tracking-wider">
            Name
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
            className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#35BDF5] transition-colors text-sm"
          />
        </div>
        <div>
          <label className="block text-white/70 text-xs font-semibold mb-1.5 uppercase tracking-wider">
            Email
          </label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@email.com"
            className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#35BDF5] transition-colors text-sm"
          />
        </div>
      </div>
      <div>
        <label className="block text-white/70 text-xs font-semibold mb-1.5 uppercase tracking-wider">
          Phone (optional)
        </label>
        <input
          type="tel"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          placeholder="+91 9876543210"
          className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#35BDF5] transition-colors text-sm"
        />
      </div>
      <div>
        <label className="block text-white/70 text-xs font-semibold mb-1.5 uppercase tracking-wider">
          Message
        </label>
        <textarea
          required
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us about your interest, partnership, or feedback..."
          className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#35BDF5] transition-colors text-sm resize-none"
        />
      </div>
      <motion.button
        type="submit"
        disabled={loading}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full bg-gradient-to-r from-[#35BDF5] to-[#4B1D95] text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {loading ? (
          <span className="animate-spin w-5 h-5 border-2 border-white/40 border-t-white rounded-full" />
        ) : (
          <>
            Send Message <Send size={16} />
          </>
        )}
      </motion.button>
    </form>
  );
}

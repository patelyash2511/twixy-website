"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Products", href: "/products" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="container-shell pt-4">
        <div
          className={`site-nav rounded-2xl transition-all duration-300 ${
            scrolled ? "shadow-[0_16px_32px_rgba(7,12,25,0.45)]" : ""
          }`}
        >
          <div className="flex items-center justify-between px-4 py-3 sm:px-5">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative h-10 w-10 rounded-xl bg-gradient-to-br from-[#40C2F7] to-[#2F5FD2] flex items-center justify-center">
                <span className="text-white font-black text-sm tracking-wide">T</span>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-white/60 leading-none">Aqvital</p>
                <p className="text-lg font-bold tracking-tight text-white leading-tight">Twixy</p>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-semibold text-white/85 px-3.5 py-2 rounded-lg hover:bg-white/10 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <Link
                href="/contact"
                className="text-sm font-semibold text-white/80 hover:text-white transition-colors"
              >
                Partner
              </Link>
              <Link href="/products" className="btn-primary text-sm">
                Shop Flavors
              </Link>
            </div>

            <button
              className="md:hidden text-white p-2.5 rounded-lg border border-white/20 bg-white/5"
              onClick={() => setMobileOpen((state) => !state)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          <div
            id="mobile-nav"
            className={`md:hidden overflow-hidden border-t site-divider transition-all duration-300 ${
              mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <nav className="px-4 py-3 flex flex-col" aria-label="Mobile">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-white/85 hover:text-white text-sm font-semibold py-3 border-b border-white/10"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/products"
                className="mt-3 btn-primary text-sm justify-center"
                onClick={() => setMobileOpen(false)}
              >
                Shop Flavors
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}

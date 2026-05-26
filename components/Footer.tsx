import Link from "next/link";
import { Camera, X, PlayCircle, Mail, MapPin, Phone } from "lucide-react";

const footerLinks = {
  Products: [
    { label: "Black Currant", href: "/products/black-currant" },
    { label: "Aam Panna", href: "/products/aam-panna" },
    { label: "All Flavors", href: "/products" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Contact", href: "/contact" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "FSSAI Info", href: "#" },
  ],
};

const socials = [
  { icon: Camera, label: "Instagram", href: "#" },
  { icon: X, label: "Twitter", href: "#" },
  { icon: PlayCircle, label: "YouTube", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-[#120A1F] text-white">
      {/* Top CTA strip */}
      <div className="bg-gradient-to-r from-[#4B1D95] via-[#35BDF5]/20 to-[#4B1D95] py-10 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-3">
            Ready to{" "}
            <span className="bg-gradient-to-r from-[#35BDF5] to-[#F5B84B] bg-clip-text text-transparent">
              Twist & Sip?
            </span>
          </h2>
          <p className="text-white/70 mb-6 text-lg">
            Twixy is coming soon. Be the first to know when we launch.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-[#4B1D95] font-bold px-8 py-3 rounded-full hover:bg-[#35BDF5] hover:text-white transition-all duration-200 hover:scale-105"
          >
            Notify Me
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#35BDF5] to-[#4B1D95] flex items-center justify-center">
                <span className="text-white font-black text-base">T</span>
              </div>
              <span className="text-2xl font-black">Twixy</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-xs">
              Pre-mix water beverage with flavor locked inside the cap. Twist to
              release, swirl to mix, and refresh your day.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#35BDF5] transition-colors duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-4">
                {section}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-white/50 hover:text-white text-sm transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact info */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-10">
          <div className="flex items-center gap-2 text-white/50 text-sm">
            <Mail size={14} />
            <span>hello@twixy.in</span>
          </div>
          <div className="flex items-center gap-2 text-white/50 text-sm">
            <Phone size={14} />
            <span>+91 98765 43210</span>
          </div>
          <div className="flex items-center gap-2 text-white/50 text-sm">
            <MapPin size={14} />
            <span>Mumbai, Maharashtra, India</span>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} Twixy. All rights reserved. FSSAI Lic.
            No. 1234567890.
          </p>
          <p className="text-white/30 text-xs">
            Made with ❤️ in India. Twist. Sip. Repeat.
          </p>
        </div>
      </div>
    </footer>
  );
}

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
    { label: "FSSAI Registration", href: "/contact" },
  ],
};

const socials = [
  { icon: Camera, label: "Instagram", href: "#" },
  { icon: X, label: "Twitter", href: "#" },
  { icon: PlayCircle, label: "YouTube", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0b1220] text-white border-t site-divider">
      <section className="container-shell pt-16 pb-12">
        <div className="surface-card-strong p-7 md:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">
          <div>
            <p className="kicker">Twixy by Aqvital</p>
            <h2 className="section-heading mt-3 max-w-2xl">Clean hydration design, bold Indian flavors.</h2>
            <p className="section-text mt-3 text-sm md:text-base">
              Black Currant and Aam Panna instant drink mixes built for modern retail and everyday refreshment.
            </p>
          </div>
          <Link href="/products" className="btn-primary whitespace-nowrap">Explore Products</Link>
        </div>
      </section>

      <section className="container-shell pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#40C2F7] to-[#2F5FD2] flex items-center justify-center">
                <span className="text-white font-black text-sm">T</span>
              </div>
              <span className="text-2xl font-black tracking-tight">Twixy</span>
            </div>
            <p className="text-white/65 text-sm leading-relaxed max-w-sm">
              Aqvital Beverages crafts Twixy to deliver easy-to-mix, high-impact flavors for consumers and channel partners.
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg border border-white/20 bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([section, links]) => (
            <nav key={section} aria-label={section}>
              <h3 className="text-white font-bold text-sm uppercase tracking-[0.14em] mb-4">
                {section}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-white/60 hover:text-white text-sm transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t site-divider flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-10">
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
            <span>Kathwada, Ahmedabad, Gujarat, India</span>
          </div>
        </div>

        <div className="mt-8 p-5 rounded-xl border site-divider bg-white/[0.03]">
          <p className="text-white/70 text-xs leading-relaxed">
            FBO: AQVITAL BEVERAGES PRIVATE LIMITED / NILESH HARSHADBHAI TALSANIYA
          </p>
          <p className="text-white/50 text-xs mt-2 leading-relaxed">
            Registration No: 20726035000987 | Kind of Business: General Manufacturing |
            Issued: 06-05-2026 | Fee Paid Upto: 05-05-2027
          </p>
          <p className="text-white/40 text-xs mt-2 leading-relaxed">
            Registered Address: Shed No 54, Radhekrishna Industrial Estate, near Adarsh Silver
            Industrial Estate, GIDC Kathwada Road No-5, Kathwada, Ahmedabad, Gujarat - 382430.
          </p>
        </div>

        <div className="mt-8 pt-6 border-t site-divider flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} Aqvital Beverages Pvt. Ltd. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">
            Twixy by Aqvital | FSSAI Registration: 20726035000987
          </p>
        </div>
      </section>
    </footer>
  );
}

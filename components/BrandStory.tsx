import Link from "next/link";
import { ArrowRight, ShieldCheck, Leaf, Sparkles } from "lucide-react";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Trusted Manufacturing",
    description: "Backed by Aqvital Beverages with compliant manufacturing and FSSAI registration.",
  },
  {
    icon: Leaf,
    title: "Flavor-First Formulation",
    description: "Balanced profiles for Black Currant and Aam Panna with practical daily usability.",
  },
  {
    icon: Sparkles,
    title: "Modern Brand Direction",
    description: "Designed to feel current, clean, and premium in both digital and physical shelves.",
  },
];

export default function BrandStory() {
  return (
    <section className="section-space">
      <div className="container-shell grid lg:grid-cols-[1fr_0.9fr] gap-8 lg:gap-10 items-start">
        <header>
          <p className="kicker">Why Twixy</p>
          <h2 className="section-heading mt-4 max-w-xl">A focused beverage brand built for scale.</h2>
          <p className="section-text mt-4">
            Twixy is positioned as a clean, high-recognition instant refreshment range that combines
            Indian flavor familiarity with modern packaging and communication.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-3">
            <div className="surface-card p-4">
              <p className="text-2xl font-bold text-white">2</p>
              <p className="text-xs uppercase tracking-[0.12em] text-white/50 mt-1">Core Flavors</p>
            </div>
            <div className="surface-card p-4">
              <p className="text-2xl font-bold text-white">200 ml</p>
              <p className="text-xs uppercase tracking-[0.12em] text-white/50 mt-1">Serving Focus</p>
            </div>
            <div className="surface-card p-4">
              <p className="text-2xl font-bold text-white">Low Sugar</p>
              <p className="text-xs uppercase tracking-[0.12em] text-white/50 mt-1">Profile</p>
            </div>
          </div>

          <Link href="/about" className="mt-7 inline-flex items-center gap-2 btn-secondary">
            Read Full Brand Story <ArrowRight size={16} />
          </Link>
        </header>

        <section className="surface-card-strong p-6 md:p-7" aria-label="Twixy brand pillars">
          <h3 className="display-font text-2xl text-white">Brand pillars</h3>
          <ul className="mt-5 space-y-5">
            {pillars.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                  <Icon size={16} className="text-[#9ccaf8]" />
                </span>
                <span>
                  <strong className="block text-white text-sm font-semibold">{title}</strong>
                  <span className="text-sm text-white/65 leading-relaxed">{description}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}

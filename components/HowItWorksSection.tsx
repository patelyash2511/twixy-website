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
    <section className="section-space bg-[#0f182c]/50 border-y site-divider">
      <div className="container-shell">
        <header className="max-w-3xl">
          <p className="kicker">How It Works</p>
          <h2 className="section-heading mt-4">A simple 4-step preparation flow.</h2>
          <p className="section-text mt-4">
            The Twixy format is designed for consistency and convenience. Each pouch follows the same
            clear preparation process for easy daily use.
          </p>
        </header>

        <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {howItWorksSteps.map((step) => {
            const Icon = iconMap[step.icon as keyof typeof iconMap];

            return (
              <li key={step.step} className="surface-card p-5">
                <div className="w-11 h-11 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center mb-4">
                  <Icon size={20} style={{ color: step.color }} />
                </div>
                <p className="text-[11px] uppercase tracking-[0.12em] text-white/45 mb-2">Step {step.step}</p>
                <h3 className="text-base font-semibold text-white">{step.title}</h3>
                <p className="text-sm text-white/65 mt-2 leading-relaxed">{step.description}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

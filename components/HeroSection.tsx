import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Droplets } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-36 pb-16 md:pt-40 md:pb-24">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 left-[-120px] h-[22rem] w-[22rem] rounded-full bg-[#40C2F7]/20 blur-3xl" />
        <div className="absolute -bottom-16 right-[-100px] h-[20rem] w-[20rem] rounded-full bg-[#F38A2B]/20 blur-3xl" />
      </div>

      <div className="container-shell relative z-10 grid gap-10 lg:grid-cols-[1.02fr_0.98fr] items-center">
        <header>
          <p className="kicker">Aqvital presents Twixy</p>
          <h1 className="section-heading mt-5 max-w-2xl">
            Functional refreshment.
            <span className="block text-[#9ccaf8]">Built for everyday movement.</span>
          </h1>
          <p className="section-text mt-5 text-base md:text-lg max-w-xl">
            Twixy delivers clean, flavor-forward hydration with easy prep, low sugar positioning,
            and premium shelf appeal for modern Indian consumers.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/products" className="btn-primary">
              Explore Flavors <ArrowRight size={16} />
            </Link>
            <Link href="/how-it-works" className="btn-secondary">
              How It Works
            </Link>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2 text-sm text-white/75" aria-label="Key product highlights">
            <li className="surface-card px-4 py-3 inline-flex items-center gap-2">
              <ShieldCheck size={16} className="text-[#40C2F7]" />
              FSSAI Registered Brand
            </li>
            <li className="surface-card px-4 py-3 inline-flex items-center gap-2">
              <Droplets size={16} className="text-[#F4B34A]" />
              Two Distinctive Flavor Profiles
            </li>
          </ul>
        </header>

        <aside className="surface-card-strong p-6 md:p-8" aria-label="Twixy products showcase">
          <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-4 min-h-[22rem]">
            <figure className="relative h-[18rem] sm:h-[20rem] w-full">
              <Image
                src="/images/black-currant-bottle.jpeg"
                alt="Twixy Black Currant bottle"
                fill
                unoptimized
                priority
                className="object-contain"
              />
            </figure>

            <span className="mb-12 text-white/70 font-semibold">+</span>

            <figure className="relative h-[18rem] sm:h-[20rem] w-full">
              <Image
                src="/images/aam-panna-bottle.jpeg"
                alt="Twixy Aam Panna bottle"
                fill
                unoptimized
                priority
                className="object-contain"
              />
            </figure>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 text-xs sm:text-sm">
            <div className="rounded-lg border border-white/20 bg-white/8 px-3 py-2 text-center">Black Currant</div>
            <div className="rounded-lg border border-white/20 bg-white/8 px-3 py-2 text-center">Aam Panna</div>
          </div>
        </aside>
      </div>
    </section>
  );
}

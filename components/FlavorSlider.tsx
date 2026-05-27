import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { products } from "@/data/products";

export default function FlavorSlider() {
  return (
    <section className="section-space">
      <div className="container-shell">
        <header className="max-w-3xl">
          <p className="kicker">Our Products</p>
          <h2 className="section-heading mt-4">Two flavors. One clear product system.</h2>
          <p className="section-text mt-4">
            Twixy keeps the portfolio focused and easy to understand, with high-recognition flavor stories
            that work across modern retail, general trade, and online channels.
          </p>
        </header>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {products.map((product) => (
            <article
              key={product.id}
              className="surface-card overflow-hidden grid md:grid-cols-[0.95fr_1.05fr]"
            >
              <div className="relative min-h-[16rem] bg-gradient-to-b from-white/[0.07] to-white/[0.02]">
                <Image
                  src={product.bottleImage}
                  alt={`Twixy ${product.name} bottle`}
                  fill
                  unoptimized
                  className="object-contain p-5"
                />
              </div>

              <div className="p-6 md:p-7">
                <p className="text-[11px] uppercase tracking-[0.14em] text-white/55">{product.volume}</p>
                <h3 className="display-font mt-2 text-2xl text-white">{product.name}</h3>
                <p className="mt-2 text-white/80 font-semibold text-sm">{product.tagline}</p>
                <p className="mt-3 text-white/64 text-sm leading-relaxed">{product.description}</p>

                <ul className="mt-4 space-y-2">
                  {product.keyFeatures.slice(0, 3).map((feature) => (
                    <li key={feature} className="text-sm text-white/70">
                      • {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/products/${product.slug}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#9ccaf8] hover:text-white transition-colors"
                >
                  View Product <ArrowRight size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/products" className="btn-secondary">
            Browse Full Product Catalog
          </Link>
        </div>
      </div>
    </section>
  );
}

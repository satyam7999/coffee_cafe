"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { COFFEE_PRODUCTS } from "@/data/coffeeData";
import { ArrowLeft, ShoppingBag, MapPin } from "lucide-react";
import MagneticButton from "@/components/MagneticButton";

export default function CoffeeDetailPage() {
  const params = useParams();
  const id = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const product = COFFEE_PRODUCTS.find((p) => p.id === id) || COFFEE_PRODUCTS[0];

  return (
    <main className="min-h-screen bg-espresso text-cream">
      <Navbar />

      <section className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        {/* Back Link */}
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-caramel-light hover:text-cream transition-colors uppercase mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>BACK TO COFFEE MENU</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Product Image Artwork */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[380px] sm:min-h-[460px] glass-panel rounded-3xl p-8 border-caramel/30">
            <div className="absolute inset-0 bg-caramel/15 rounded-3xl blur-xl" />
            <div className="relative w-64 sm:w-80 md:w-96 aspect-square drop-shadow-[0_25px_50px_rgba(0,0,0,0.8)]">
              <Image src={product.image} alt={product.name} fill className="object-contain" />
            </div>
          </div>

          {/* Right Column: Detailed Profiles & Flavor Meters */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[10px] font-mono tracking-widest uppercase text-caramel-light bg-caramel/25 px-3 py-1 rounded-full border border-caramel/30">
                {product.category}
              </span>
              <span className="text-xs font-mono text-beigeSoft/60 flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-caramel-light" />
                {product.origin}
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl font-bold text-cream mb-2">{product.name}</h1>
            <p className="text-sm font-mono text-caramel-light mb-4">{product.subtitle}</p>

            <span className="font-serif text-3xl font-bold text-gradient-gold mb-6">{product.price}</span>

            <p className="text-base text-beigeSoft/90 font-light leading-relaxed mb-8">{product.description}</p>

            {/* Flavor Meter Diagnostics */}
            <div className="w-full space-y-4 glass-panel p-6 rounded-2xl border-caramel/20 mb-8">
              <h4 className="font-mono text-xs uppercase tracking-widest text-caramel-light mb-2">
                Flavor & Extraction Metrics
              </h4>

              {/* Body Meter */}
              <div>
                <div className="flex justify-between text-xs font-mono text-beigeSoft mb-1">
                  <span>Body / Mouthfeel</span>
                  <span>{product.body} / 10</span>
                </div>
                <div className="w-full bg-espresso-dark h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-caramel to-amberWarm h-full rounded-full transition-all duration-700"
                    style={{ width: `${(product.body / 10) * 100}%` }}
                  />
                </div>
              </div>

              {/* Acidity Meter */}
              <div>
                <div className="flex justify-between text-xs font-mono text-beigeSoft mb-1">
                  <span>Acidity Level</span>
                  <span>{product.acidity} / 10</span>
                </div>
                <div className="w-full bg-espresso-dark h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-amberWarm to-goldAccent h-full rounded-full transition-all duration-700"
                    style={{ width: `${(product.acidity / 10) * 100}%` }}
                  />
                </div>
              </div>

              {/* Roast Profile */}
              <div className="pt-2 flex items-center justify-between text-xs font-mono text-beigeSoft">
                <span>Roast Profile</span>
                <span className="font-bold text-caramel-light">{product.roastLevel} Roast</span>
              </div>
            </div>

            {/* Flavor Notes */}
            <div className="mb-8 w-full">
              <span className="text-xs font-mono uppercase tracking-widest text-beigeSoft/60 block mb-2">
                Tasting Notes
              </span>
              <div className="flex flex-wrap gap-2">
                {product.notes.map((note, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-mono bg-coffee-medium/60 text-cream px-3 py-1.5 rounded-lg border border-caramel/30"
                  >
                    ✦ {note}
                  </span>
                ))}
              </div>
            </div>

            {/* Order CTA */}
            <Link href={`/order?item=${product.id}`} className="w-full">
              <MagneticButton as="div" cursorType="order" className="w-full">
                <div className="w-full py-4 rounded-2xl bg-gradient-to-r from-caramel via-caramel-light to-amberWarm hover:brightness-110 text-cream font-bold text-sm tracking-widest uppercase shadow-lg flex items-center justify-center gap-3">
                  <ShoppingBag className="h-5 w-5" />
                  <span>ORDER THIS BREW NOW ({product.price})</span>
                </div>
              </MagneticButton>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { COFFEE_PRODUCTS } from "@/data/coffeeData";
import { ArrowUpRight } from "lucide-react";

export default function CoffeeCollectionPage() {
  return (
    <main className="min-h-screen bg-espresso text-cream">
      <Navbar />

      <section className="pt-36 pb-20 px-6 md:px-12 bg-gradient-to-b from-espresso-dark via-espresso to-coffee-dark border-b border-caramel/20">
        <div className="max-w-7xl mx-auto text-center flex flex-col items-center">
          <span className="text-xs font-mono tracking-[0.4em] uppercase text-caramel-light mb-4 block">
            // Micro-Lot Selections
          </span>
          <h1 className="font-serif text-5xl sm:text-7xl font-bold tracking-tight mb-4">
            SPECIALTY COFFEE
          </h1>
          <p className="text-base sm:text-lg text-beigeSoft/80 max-w-2xl font-light leading-relaxed">
            Discover our complete lineup of artisanal coffee, each with unique origin notes, roast density, and extraction balance.
          </p>
        </div>
      </section>

      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {COFFEE_PRODUCTS.map((product) => (
            <div
              key={product.id}
              className="glass-panel rounded-3xl p-6 flex flex-col justify-between hover:border-caramel-light/50 transition-all group"
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-mono uppercase text-caramel-light bg-caramel/20 px-3 py-1 rounded-full border border-caramel/30">
                    {product.roastLevel} Roast
                  </span>
                  <span className="font-serif text-xl font-bold text-gradient-gold">{product.price}</span>
                </div>

                <div className="relative w-full aspect-square my-4 flex items-center justify-center">
                  <div className="relative w-44 h-44 group-hover:scale-105 transition-transform duration-500">
                    <Image src={product.image} alt={product.name} fill className="object-contain" />
                  </div>
                </div>

                <h3 className="font-serif text-2xl font-bold text-cream mb-1">{product.name}</h3>
                <p className="text-xs font-mono text-beigeSoft/60 mb-3">{product.origin}</p>
                <p className="text-xs text-beigeSoft/80 font-light mb-4 leading-relaxed">{product.description}</p>
              </div>

              <Link
                href={`/coffee/${product.id}`}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-caramel to-amberWarm hover:brightness-110 text-center text-xs font-bold tracking-wider text-cream uppercase transition-all flex items-center justify-center gap-2"
              >
                <span>EXPLORE PROFILE</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}

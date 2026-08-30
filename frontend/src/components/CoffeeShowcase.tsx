"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Flame, Droplet } from "lucide-react";
import { COFFEE_PRODUCTS } from "@/data/coffeeData";

export default function CoffeeShowcase() {
  const featuredProducts = COFFEE_PRODUCTS.filter((p) => p.featured);

  return (
    <section className="py-28 px-6 md:px-12 bg-espresso relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-caramel/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-mono tracking-[0.3em] text-caramel-light uppercase block mb-3">
              // Editorial Collection
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-cream tracking-tight">
              FIND YOUR <br />
              <span className="font-script text-gradient-gold text-5xl md:text-7xl font-normal lowercase tracking-normal">
                Perfect Cup
              </span>
            </h2>
          </div>
          <p className="text-sm md:text-base text-beigeSoft/80 max-w-md font-light leading-relaxed">
            Hand-selected micro-lots roasted in small batches to preserve distinctive floral aromas, rich cocoa notes, and silky crema.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              data-cursor="explore"
              className="group relative rounded-3xl glass-panel p-6 flex flex-col justify-between hover:border-caramel-light/60 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(26,9,5,0.9)]"
            >
              {/* Top Meta Header */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-mono tracking-widest uppercase text-caramel-light bg-caramel/20 px-3 py-1 rounded-full border border-caramel/30">
                  {product.category}
                </span>
                <span className="font-serif text-xl font-bold text-gradient-gold">
                  {product.price}
                </span>
              </div>

              {/* Coffee Image Container with Smooth Rotation Effect */}
              <div className="relative w-full aspect-square my-4 flex items-center justify-center overflow-hidden">
                <div className="relative w-48 h-48 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-700 ease-out">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.7)]"
                  />
                </div>
              </div>

              {/* Product Info */}
              <div className="mt-4">
                <h3 className="font-serif text-2xl font-bold text-cream group-hover:text-caramel-light transition-colors mb-1">
                  {product.name}
                </h3>
                <p className="text-xs text-beigeSoft/60 font-mono mb-3">{product.subtitle}</p>
                <p className="text-xs text-beigeSoft/80 line-clamp-2 mb-4 font-light leading-relaxed">
                  {product.description}
                </p>

                {/* Flavor Notes Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {product.notes.map((note, i) => (
                    <span
                      key={i}
                      className="text-[10px] bg-coffee-medium/60 text-beigeSoft px-2.5 py-1 rounded-md border border-caramel/20"
                    >
                      {note}
                    </span>
                  ))}
                </div>

                {/* View Details CTA */}
                <Link
                  href={`/coffee/${product.id}`}
                  className="w-full py-3 rounded-xl bg-coffee-medium/40 hover:bg-caramel text-cream font-medium text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 group/btn border border-caramel/20"
                >
                  <span>VIEW DETAILS</span>
                  <ArrowUpRight className="h-4 w-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

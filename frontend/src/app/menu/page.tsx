"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowUpRight, Coffee, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { COFFEE_PRODUCTS, CoffeeProduct } from "@/data/coffeeData";

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { id: "all", label: "ALL BREWS" },
    { id: "espresso", label: "ESPRESSO" },
    { id: "brewed", label: "POUR OVER & BREWED" },
    { id: "cold", label: "COLD BREW" },
    { id: "specialty", label: "SPECIALTY LATTE" },
    { id: "dessert", label: "DESSERTS & AFFOGATO" },
  ];

  const filteredProducts = COFFEE_PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.notes.some((n) => n.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-espresso text-cream">
      <Navbar />

      {/* Header Banner */}
      <section className="pt-36 pb-20 px-6 md:px-12 bg-gradient-to-b from-espresso-dark via-espresso to-coffee-dark border-b border-caramel/20">
        <div className="max-w-7xl mx-auto text-center flex flex-col items-center">
          <span className="text-xs font-mono tracking-[0.4em] uppercase text-caramel-light mb-4 block">
            // Artisanal Menu
          </span>
          <h1 className="font-serif text-5xl sm:text-7xl font-bold tracking-tight mb-4">
            CRAFTED MENU
          </h1>
          <p className="text-base sm:text-lg text-beigeSoft/80 max-w-2xl font-light leading-relaxed mb-10">
            Explore our curated menu of single-origin espresso, nitrogen cold brews, and house-made coffee delights.
          </p>

          {/* Search Input */}
          <div className="relative w-full max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-beigeSoft/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, flavor notes (e.g. Vanilla, Cocoa)..."
              className="w-full pl-12 pr-6 py-3.5 rounded-full bg-coffee-medium/40 border border-caramel/30 text-cream text-xs font-mono tracking-wider placeholder:text-beigeSoft/40 focus:outline-none focus:border-caramel-light transition-colors"
            />
          </div>
        </div>
      </section>

      {/* Category Navigation Bar */}
      <section className="py-8 px-6 md:px-12 bg-coffee-dark border-b border-caramel/15 sticky top-[72px] z-30 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex items-center justify-start md:justify-center gap-3 overflow-x-auto no-scrollbar py-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-mono tracking-widest uppercase transition-all whitespace-nowrap border ${
                selectedCategory === cat.id
                  ? "bg-caramel-light text-espresso font-bold border-caramel-light shadow-md"
                  : "bg-coffee-medium/30 text-beigeSoft/70 border-caramel/20 hover:border-caramel/40 hover:text-cream"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto min-h-[500px]">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <Coffee className="h-12 w-12 text-caramel-light/40 mx-auto mb-4" />
            <h3 className="font-serif text-2xl font-bold mb-2">No Coffee Matches Found</h3>
            <p className="text-xs font-mono text-beigeSoft/60">Try clearing your search query or selecting another category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredProducts.map((product, idx) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group glass-panel rounded-3xl p-6 flex flex-col justify-between hover:border-caramel-light/50 transition-all"
                >
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] font-mono tracking-widest uppercase text-caramel-light bg-caramel/20 px-3 py-1 rounded-full border border-caramel/30">
                        {product.origin}
                      </span>
                      <span className="font-serif text-xl font-bold text-gradient-gold">
                        {product.price}
                      </span>
                    </div>

                    <div className="relative w-full aspect-square my-4 flex items-center justify-center">
                      <div className="relative w-44 h-44 group-hover:scale-105 transition-transform duration-500">
                        <Image src={product.image} alt={product.name} fill className="object-contain" />
                      </div>
                    </div>

                    <h3 className="font-serif text-2xl font-bold text-cream mb-1">{product.name}</h3>
                    <p className="text-xs font-mono text-caramel-light mb-3">{product.subtitle}</p>
                    <p className="text-xs text-beigeSoft/80 font-light mb-4 leading-relaxed">{product.description}</p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {product.notes.map((note, i) => (
                        <span key={i} className="text-[10px] bg-coffee-medium/60 text-beigeSoft px-2 py-0.5 rounded border border-caramel/20">
                          {note}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <Link
                        href={`/coffee/${product.id}`}
                        className="flex-1 py-3 rounded-xl bg-coffee-medium/40 hover:bg-coffee-medium/80 border border-caramel/30 text-center text-xs font-mono tracking-wider text-cream uppercase transition-colors"
                      >
                        DETAILS
                      </Link>
                      <Link
                        href={`/order?item=${product.id}`}
                        className="flex-1 py-3 rounded-xl bg-gradient-to-r from-caramel to-amberWarm hover:brightness-110 text-center text-xs font-bold tracking-wider text-cream uppercase shadow-md transition-all"
                      >
                        ORDER NOW
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}

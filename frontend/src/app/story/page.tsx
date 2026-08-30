"use client";

import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { BRAND_STORY_TIMELINE } from "@/data/coffeeData";
import { Sparkles, Heart, Compass, Flame } from "lucide-react";

export default function StoryPage() {
  return (
    <main className="min-h-screen bg-espresso text-cream">
      <Navbar />

      {/* Hero Narrative */}
      <section className="pt-36 pb-24 px-6 md:px-12 bg-gradient-to-b from-espresso-dark via-espresso to-coffee-dark border-b border-caramel/20">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <span className="text-xs font-mono tracking-[0.4em] uppercase text-caramel-light mb-4 block">
            // Brand Heritage
          </span>
          <h1 className="font-serif text-5xl sm:text-7xl font-bold tracking-tight mb-6">
            OUR STORY & CRAFT
          </h1>
          <p className="text-lg text-beigeSoft/90 font-light leading-relaxed mb-8">
            Born out of a relentless passion for ethical bean sourcing and slow morning rituals, Coffee Café was established to transform your daily brew into an unforgettable sensory experience.
          </p>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-28 px-6 md:px-12 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-mono tracking-[0.3em] uppercase text-caramel-light block mb-2">
            // The Journey
          </span>
          <h2 className="font-serif text-4xl font-bold">MILESTONES OF OUR ROASTERY</h2>
        </div>

        <div className="relative border-l border-caramel-light/30 pl-6 sm:pl-10 space-y-16 ml-4 sm:ml-12">
          {BRAND_STORY_TIMELINE.map((item, idx) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative group"
            >
              {/* Timeline Bullet */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-caramel-light text-espresso flex items-center justify-center font-bold text-xs shadow-[0_0_15px_#D9B89C]">
                ✦
              </div>

              <span className="font-serif text-4xl sm:text-5xl font-bold text-gradient-gold block mb-2">
                {item.year}
              </span>
              <h3 className="font-serif text-2xl font-bold text-cream mb-3">{item.title}</h3>
              <p className="text-sm sm:text-base text-beigeSoft/80 font-light max-w-2xl leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pillars Section */}
      <section className="py-24 px-6 md:px-12 bg-espresso-dark border-t border-caramel/20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-panel p-8 rounded-3xl">
            <Compass className="h-8 w-8 text-caramel-light mb-4" />
            <h3 className="font-serif text-2xl font-bold mb-2">Ethical Sourcing</h3>
            <p className="text-xs text-beigeSoft/80 font-light leading-relaxed">
              We partner directly with high-altitude family farms in Ethiopia, Colombia, and Guatemala, ensuring fair compensation and sustainable agriculture.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-3xl">
            <Flame className="h-8 w-8 text-caramel-light mb-4" />
            <h3 className="font-serif text-2xl font-bold mb-2">Precision Roasting</h3>
            <p className="text-xs text-beigeSoft/80 font-light leading-relaxed">
              Every batch is slow-roasted in small profiles, optimizing bean density and locking in complex natural sugar notes.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-3xl">
            <Heart className="h-8 w-8 text-caramel-light mb-4" />
            <h3 className="font-serif text-2xl font-bold mb-2">Community First</h3>
            <p className="text-xs text-beigeSoft/80 font-light leading-relaxed">
              Our café in Gwalior is a welcoming sanctuary built for slow conversations, masterclasses, and vibrant coffee culture.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Flame, Snowflake, Award } from "lucide-react";

export default function PremiumBlendSection() {
  const [activeTab, setActiveTab] = useState(0);

  const blends = [
    {
      id: "01",
      title: "Premium Roast Blend",
      subtitle: "Dark Roasted Arabica & Robusta",
      description: "A commanding signature espresso profile with notes of bittersweet dark chocolate, roasted hazelnut, and dense velvet crema.",
      image: "/assets/coffee-white.png",
      tag: "Signature Roast",
      icon: Award,
    },
    {
      id: "02",
      title: "Hot Steamed Specialty",
      subtitle: "Microfoam Silk & Pour-Over",
      description: "Steamed whole milk folded into rich espresso, creating a silky texture and warming cinnamon sweetness in every sip.",
      image: "/assets/coffee-white1.png",
      tag: "Warming Classic",
      icon: Flame,
    },
    {
      id: "03",
      title: "Cold Cascade Brew",
      subtitle: "Slow Steeped Nitrogen Infused",
      description: "24-hour cold immersion extraction poured over ice, delivering clean caramel acidity and zero bitter harshness.",
      image: "/assets/coffee2.png",
      tag: "Cold Brewed",
      icon: Snowflake,
    },
  ];

  return (
    <section className="py-28 px-6 md:px-12 bg-espresso-dark relative overflow-hidden border-t border-caramel/20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Interactive Image Switcher */}
        <div className="lg:col-span-6 relative flex items-center justify-center min-h-[380px] sm:min-h-[460px]">
          {/* Subtle Ambient Backlight */}
          <div className="absolute inset-0 bg-caramel/20 rounded-full blur-[100px] pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={blends[activeTab].id}
              initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9, rotate: 5 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative w-72 sm:w-80 md:w-96 aspect-square"
            >
              <Image
                src={blends[activeTab].image}
                alt={blends[activeTab].title}
                fill
                className="object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)]"
                data-cursor="view"
              />
            </motion.div>
          </AnimatePresence>

          {/* Floating Bean Accents */}
          <div className="absolute top-4 left-4 w-12 h-12 opacity-40">
            <Image src="/assets/website/coffee-beans-bg.png" alt="Coffee Bean" fill className="object-contain" />
          </div>
        </div>

        {/* Right Column: Editorial Blend Selector List */}
        <div className="lg:col-span-6 flex flex-col items-start">
          <span className="text-xs font-mono tracking-[0.3em] uppercase text-caramel-light mb-3 block">
            // Crafted Excellence
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-cream tracking-tight mb-4">
            PREMIUM BLEND
          </h2>
          <p className="text-sm md:text-base text-beigeSoft/80 font-light max-w-lg mb-10 leading-relaxed">
            Roasted with patience. Crafted for people who appreciate the finest nuances in specialty coffee.
          </p>

          {/* Interactive Blend Options */}
          <div className="w-full flex flex-col gap-4">
            {blends.map((blend, index) => {
              const isActive = activeTab === index;
              const IconComp = blend.icon;

              return (
                <div
                  key={blend.id}
                  onMouseEnter={() => setActiveTab(index)}
                  onClick={() => setActiveTab(index)}
                  className={`group cursor-pointer p-6 rounded-2xl transition-all duration-400 border flex items-center justify-between ${
                    isActive
                      ? "bg-caramel/25 border-caramel-light shadow-[0_10px_30px_rgba(110,52,37,0.3)]"
                      : "bg-coffee-medium/20 border-caramel/15 hover:bg-coffee-medium/40 hover:border-caramel/30"
                  }`}
                >
                  <div className="flex items-center gap-6">
                    <span
                      className={`font-mono text-xl font-bold transition-colors ${
                        isActive ? "text-caramel-light" : "text-beigeSoft/40 group-hover:text-beigeSoft"
                      }`}
                    >
                      {blend.id}
                    </span>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <IconComp className={`h-4 w-4 ${isActive ? "text-caramel-light" : "text-beigeSoft/50"}`} />
                        <h3
                          className={`font-serif text-xl sm:text-2xl font-bold transition-colors ${
                            isActive ? "text-cream" : "text-cream/70 group-hover:text-cream"
                          }`}
                        >
                          {blend.title}
                        </h3>
                      </div>
                      <p className="text-xs text-beigeSoft/70 font-light">{blend.subtitle}</p>
                    </div>
                  </div>

                  <ArrowRight
                    className={`h-5 w-5 transition-transform ${
                      isActive ? "text-caramel-light translate-x-1" : "text-cream/20 group-hover:text-cream/60"
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

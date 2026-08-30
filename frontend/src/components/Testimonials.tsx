"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "@/data/coffeeData";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section className="py-28 px-6 md:px-12 bg-espresso relative overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-caramel/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
        <span className="text-xs font-mono tracking-[0.3em] uppercase text-caramel-light mb-4 block">
          // Voices of Coffee Culture
        </span>

        <Quote className="h-12 w-12 text-caramel-light/40 mb-6" />

        {/* Testimonial Content Transition */}
        <div className="min-h-[260px] flex items-center justify-center relative w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="flex flex-col items-center max-w-3xl"
            >
              {/* Star Ratings */}
              <div className="flex gap-1 mb-6">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-goldAccent fill-goldAccent" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-cream leading-relaxed mb-8 italic">
                "{current.quote}"
              </blockquote>

              {/* Author Details */}
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-caramel-light/40 bg-caramel/30">
                  <Image src={current.avatar} alt={current.author} fill className="object-cover p-1" />
                </div>
                <div className="text-left">
                  <h4 className="font-serif font-bold text-lg text-cream">{current.author}</h4>
                  <p className="text-xs font-mono text-caramel-light">{current.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Controls & Progress Dots */}
        <div className="flex items-center gap-6 mt-10">
          <button
            onClick={handlePrev}
            aria-label="Previous Testimonial"
            className="p-3 rounded-full bg-coffee-medium/40 hover:bg-caramel text-cream border border-caramel/30 transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex gap-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === idx ? "w-8 bg-caramel-light" : "w-2 bg-coffee-medium/60"
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            aria-label="Next Testimonial"
            className="p-3 rounded-full bg-coffee-medium/40 hover:bg-caramel text-cream border border-caramel/30 transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

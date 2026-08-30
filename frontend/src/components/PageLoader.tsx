"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PageLoader() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Check session storage so returning visits are instant
    const hasLoadedBefore = sessionStorage.getItem("coffee_cafe_loaded");
    if (hasLoadedBefore) {
      setIsLoading(false);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsLoading(false);
            sessionStorage.setItem("coffee_cafe_loaded", "true");
          }, 400);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 8;
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 1 }}
          exit={{ y: "-100%", transition: { duration: 0.9, ease: [0.77, 0, 0.175, 1] } }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-between bg-espresso-dark p-8 md:p-16 text-cream"
        >
          {/* Top subtle brand mark */}
          <div className="flex w-full justify-between items-center text-xs tracking-widest uppercase text-beigeSoft/60">
            <span>Crafted for Slow Mornings</span>
            <span>Est. 2018</span>
          </div>

          {/* Center Brand Title Reveal */}
          <div className="text-center my-auto">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="font-script text-3xl md:text-5xl text-caramel-light mb-2"
            >
              Artisanal Roastery
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
              className="font-serif text-5xl md:text-8xl tracking-wider uppercase font-bold text-gradient-gold"
            >
              COFFEE CAFÉ
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xs md:text-sm tracking-[0.3em] uppercase text-beigeSoft mt-4"
            >
              Gwalior • Madhya Pradesh
            </motion.p>
          </div>

          {/* Bottom Counter Indicator */}
          <div className="w-full flex flex-col items-center max-w-md">
            <div className="w-full bg-coffee-medium/40 h-0.5 rounded-full overflow-hidden mb-4">
              <motion.div
                className="bg-caramel-light h-full transition-all duration-200"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between w-full text-xs font-mono tracking-widest text-beigeSoft/80">
              <span>LOADING EXPERIENCE</span>
              <span className="text-base text-caramel-light font-bold">
                {progress < 10 ? `0${progress}` : progress}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

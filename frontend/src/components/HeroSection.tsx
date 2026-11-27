"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight, Compass, Sparkles, Award } from "lucide-react";
import MagneticButton from "./MagneticButton";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 20; // -10 to +10
      const y = (e.clientY / innerHeight - 0.5) * 20;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-svh w-full flex items-center justify-center pt-28 pb-16 overflow-hidden bg-gradient-to-b from-espresso-dark via-espresso to-coffee-dark"
    >
      {/* Subtle Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-caramel/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-amberWarm/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        {/* Left Column: Editorial Typography */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-caramel/25 border border-caramel-light/30 text-caramel-light text-xs font-mono tracking-[0.25em] uppercase mb-6"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>CRAFTED FOR SLOW MORNINGS</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-cream leading-[1.05] mb-6"
          >
            WE SERVE <br />
            THE RICHEST <br />
            <span className="font-script text-gradient-gold text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-normal lowercase tracking-normal -my-2 inline-block">
              Coffee
            </span>{" "}
            <br />
            IN THE CITY.
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-lg md:text-xl text-beigeSoft/90 font-light max-w-xl leading-relaxed mb-8"
          >
            Roasted with intention. Served with obsession. Discover single-origin Arabica crafted into an unforgettable daily ritual.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4 sm:gap-6"
          >
            <Link href="/menu">
              <MagneticButton
                as="div"
                cursorType="explore"
                className="px-8 py-4 rounded-full bg-gradient-to-r from-caramel via-caramel-light to-amberWarm hover:brightness-110 text-cream font-semibold text-xs tracking-widest uppercase shadow-[0_10px_30px_rgba(110,52,37,0.5)] border border-amberWarm/40 flex items-center gap-3 group"
              >
                <span>EXPLORE OUR COFFEE</span>
                <ArrowDownRight className="h-4 w-4 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
              </MagneticButton>
            </Link>

            <Link href="/order">
              <MagneticButton
                as="div"
                cursorType="order"
                className="px-8 py-4 rounded-full bg-coffee-medium/40 hover:bg-coffee-medium/80 border border-beigeSoft/30 text-cream font-medium text-xs tracking-widest uppercase backdrop-blur-md transition-colors"
              >
                <span>ORDER NOW</span>
              </MagneticButton>
            </Link>
          </motion.div>
        </div>

        {/* Right Column: Floating 3D Coffee Cup Artwork */}
        <div className="lg:col-span-5 relative flex items-center justify-center min-h-[380px] sm:min-h-[480px]">
          {/* Mouse Parallax Artwork Container */}
          <motion.div
            style={{
              x: mousePos.x * 1.5,
              y: mousePos.y * 1.5,
              rotateX: -mousePos.y * 0.5,
              rotateY: mousePos.x * 0.5,
            }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="relative w-full max-w-md aspect-square flex items-center justify-center"
          >
            {/* Background Halo Disc */}
            <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-caramel/30 via-amberWarm/20 to-transparent blur-xl animate-pulseGlow" />

            {/* Coffee Cup Hero Image */}
            <div className="relative w-72 sm:w-80 md:w-96 aspect-square drop-shadow-[0_25px_50px_rgba(0,0,0,0.8)] animate-float">
              <Image
                src="/assets/coffee-white.png"
                alt="Artisanal Roasted Coffee Cup"
                fill
                priority
                className="object-contain"
                data-cursor="view"
              />
            </div>

            {/* Floating Parallax Bean 1 */}
            <motion.div
              animate={{
                y: [0, -15, 0],
                rotate: [0, 15, 0],
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-4 left-4 w-14 h-14 opacity-85"
            >
              <Image
                src="/assets/website/coffee-beans-bg.png"
                alt="Coffee Bean"
                fill
                className="object-contain"
              />
            </motion.div>

            {/* Floating Parallax Bean 2 */}
            <motion.div
              animate={{
                y: [0, 18, 0],
                rotate: [0, -20, 0],
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-6 right-2 w-16 h-16 opacity-90"
            >
              <Image
                src="/assets/website/coffee-beans-bg.png"
                alt="Coffee Bean"
                fill
                className="object-contain"
              />
            </motion.div>

            {/* Floating Quality Badges */}
            <motion.div
              style={{ x: mousePos.x * -0.8, y: mousePos.y * -0.8 }}
              className="absolute top-10 right-0 glass-panel px-4 py-2 rounded-2xl flex items-center gap-2 text-xs font-mono tracking-wider text-cream shadow-lg"
            >
              <Award className="h-4 w-4 text-goldAccent" />
              <span>100% Arabica</span>
            </motion.div>

            <motion.div
              style={{ x: mousePos.x * 0.9, y: mousePos.y * 0.9 }}
              className="absolute bottom-12 left-0 glass-panel px-4 py-2 rounded-2xl flex items-center gap-2 text-xs font-mono tracking-wider text-cream shadow-lg"
            >
              <Compass className="h-4 w-4 text-caramel-light" />
              <span>Freshly Roasted Daily</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Discovery Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-80 hover:opacity-100 transition-opacity">
        <span className="text-[10px] tracking-[0.3em] font-mono uppercase text-beigeSoft">
          SCROLL TO DISCOVER
        </span>
        <div className="w-0.5 h-10 bg-caramel-light/30 overflow-hidden rounded-full">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
            className="w-full h-1/2 bg-caramel-light"
          />
        </div>
      </div>
    </section>
  );
}

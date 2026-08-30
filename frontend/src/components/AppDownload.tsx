"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Smartphone, Download, Star, ShieldCheck } from "lucide-react";
import MagneticButton from "./MagneticButton";

export default function AppDownload() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 16;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section className="py-28 px-6 md:px-12 bg-gradient-to-b from-espresso to-espresso-dark relative overflow-hidden">
      {/* Background Texture Overlay */}
      <div className="absolute inset-0 opacity-15 pointer-events-none mix-blend-overlay">
        <Image
          src="/assets/website/close-up-view-dark-fresh-roasted-coffee-beans-coffee-beans-background.jpg"
          alt="Coffee Texture"
          fill
          className="object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Column: Mobile App Copy & Download Buttons */}
        <div className="lg:col-span-6 flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-caramel/30 border border-caramel-light/30 text-caramel-light text-xs font-mono tracking-widest uppercase mb-6">
            <Smartphone className="h-3.5 w-3.5" />
            <span>Mobile Ordering App</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-cream tracking-tight mb-6 leading-tight">
            YOUR PERFECT CUP. <br />
            <span className="font-script text-gradient-gold text-5xl md:text-7xl font-normal lowercase tracking-normal">
              Wherever you are.
            </span>
          </h2>

          <p className="text-base text-beigeSoft/90 font-light max-w-lg mb-8 leading-relaxed">
            Order ahead, customize your brew temperature and milk ratio, track fresh micro-lot releases, and earn artisanal bean rewards with every cup.
          </p>

          {/* App Store & Play Store Download Badges */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-8">
            <MagneticButton cursorType="button" className="group">
              <div className="px-6 py-3.5 rounded-2xl bg-coffee-medium/80 hover:bg-caramel border border-caramel/40 text-cream flex items-center gap-3 transition-all duration-300 shadow-lg">
                <Image src="/assets/website/app_store.png" alt="App Store" width={28} height={28} className="object-contain" />
                <div className="flex flex-col text-left">
                  <span className="text-[9px] font-mono tracking-wider text-beigeSoft/80 uppercase">Download on</span>
                  <span className="text-sm font-bold tracking-wide">App Store</span>
                </div>
              </div>
            </MagneticButton>

            <MagneticButton cursorType="button" className="group">
              <div className="px-6 py-3.5 rounded-2xl bg-coffee-medium/80 hover:bg-caramel border border-caramel/40 text-cream flex items-center gap-3 transition-all duration-300 shadow-lg">
                <Image src="/assets/website/play_store.png" alt="Google Play" width={28} height={28} className="object-contain" />
                <div className="flex flex-col text-left">
                  <span className="text-[9px] font-mono tracking-wider text-beigeSoft/80 uppercase">Get it on</span>
                  <span className="text-sm font-bold tracking-wide">Google Play</span>
                </div>
              </div>
            </MagneticButton>
          </div>

          {/* Trust Badges */}
          <div className="flex items-center gap-6 text-xs text-beigeSoft/60 font-mono">
            <div className="flex items-center gap-1.5">
              <Star className="h-4 w-4 text-goldAccent fill-goldAccent" />
              <span>4.9 Rating (12k+ Reviews)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-caramel-light" />
              <span>Instant Contactless Pickup</span>
            </div>
          </div>
        </div>

        {/* Right Column: 3D Phone Perspective Card */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="lg:col-span-6 relative flex items-center justify-center min-h-[420px]"
        >
          <motion.div
            animate={{
              rotateX: -tilt.y,
              rotateY: tilt.x,
            }}
            transition={{ type: "spring", stiffness: 120, damping: 18 }}
            className="relative w-full max-w-sm glass-panel rounded-[2.5rem] p-6 border-caramel/30 shadow-[0_30px_70px_rgba(26,9,5,0.95)]"
          >
            {/* Phone Screen Mockup Header */}
            <div className="w-full flex justify-between items-center mb-6 pb-4 border-b border-caramel/20">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-caramel-light/20 flex items-center justify-center">
                  <Smartphone className="h-4 w-4 text-caramel-light" />
                </div>
                <span className="font-serif font-bold text-sm tracking-wider text-cream">COFFEE CAFÉ APP</span>
              </div>
              <span className="text-[10px] font-mono bg-caramel-light/20 text-caramel-light px-2.5 py-1 rounded-full">v2.4 Live</span>
            </div>

            {/* Simulated App Screen Preview */}
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-espresso-dark/90 border border-caramel/20 flex items-center gap-4">
                <div className="w-14 h-14 relative rounded-xl overflow-hidden bg-caramel/30 flex-shrink-0">
                  <Image src="/assets/coffee-white.png" alt="Espresso" fill className="object-contain p-1" />
                </div>
                <div className="flex-1">
                  <h4 className="font-serif font-bold text-sm text-cream">Velvet Cappuccino</h4>
                  <p className="text-[10px] text-beigeSoft/60">Double Shot • Oat Milk • Extra Hot</p>
                  <span className="text-xs font-bold text-gradient-gold">₹240 • Ready in 4 mins</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-espresso-dark/90 border border-caramel/20 flex items-center gap-4">
                <div className="w-14 h-14 relative rounded-xl overflow-hidden bg-caramel/30 flex-shrink-0">
                  <Image src="/assets/coffee2.png" alt="Nitro Cold Brew" fill className="object-contain p-1" />
                </div>
                <div className="flex-1">
                  <h4 className="font-serif font-bold text-sm text-cream">Nitro Cold Brew</h4>
                  <p className="text-[10px] text-beigeSoft/60">24h Cold Steeped • Cascading Foam</p>
                  <span className="text-xs font-bold text-gradient-gold">₹280 • Quick Pickup</span>
                </div>
              </div>
            </div>

            <div className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-caramel to-amberWarm text-center text-xs font-bold uppercase tracking-widest text-cream shadow-md">
              1-TAP EXPRESS ORDER
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

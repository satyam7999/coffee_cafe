"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Navigation } from "lucide-react";
import { LOCATION_INFO } from "@/data/coffeeData";
import MagneticButton from "./MagneticButton";

export default function ContactSection() {
  return (
    <section className="py-28 px-6 md:px-12 bg-espresso relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Location & Contact Details */}
        <div className="lg:col-span-6 flex flex-col items-start">
          <span className="text-xs font-mono tracking-[0.3em] uppercase text-caramel-light mb-3 block">
            // Sanctuary & Roastery
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-cream tracking-tight mb-8">
            COME FIND US.
          </h2>

          <div className="w-full space-y-6 mb-10">
            <div className="flex items-start gap-4 p-4 rounded-2xl glass-panel border-caramel/20">
              <div className="p-3 rounded-xl bg-caramel/20 text-caramel-light flex-shrink-0">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-lg text-cream mb-1">{LOCATION_INFO.name}</h4>
                <p className="text-sm text-beigeSoft/80 font-light">{LOCATION_INFO.address}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-4 p-4 rounded-2xl glass-panel border-caramel/20">
                <div className="p-3 rounded-xl bg-caramel/20 text-caramel-light flex-shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-beigeSoft/60 block">Phone</span>
                  <a href={`tel:${LOCATION_INFO.phone}`} className="text-sm font-bold text-cream hover:text-caramel-light transition-colors">
                    {LOCATION_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl glass-panel border-caramel/20">
                <div className="p-3 rounded-xl bg-caramel/20 text-caramel-light flex-shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-beigeSoft/60 block">Email</span>
                  <a href={`mailto:${LOCATION_INFO.email}`} className="text-sm font-bold text-cream hover:text-caramel-light transition-colors">
                    {LOCATION_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl glass-panel border-caramel/20">
              <div className="p-3 rounded-xl bg-caramel/20 text-caramel-light flex-shrink-0">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm text-cream mb-1">Opening Hours</h4>
                <p className="text-xs text-beigeSoft/80 font-mono">Mon – Fri: {LOCATION_INFO.hours.weekdays}</p>
                <p className="text-xs text-beigeSoft/80 font-mono">Sat – Sun: {LOCATION_INFO.hours.weekends}</p>
              </div>
            </div>
          </div>

          <a
            href="https://maps.google.com/?q=12+Anand+Nagar+Gwalior"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MagneticButton as="div" cursorType="button">
              <div className="px-8 py-4 rounded-full bg-gradient-to-r from-caramel via-caramel-light to-amberWarm hover:brightness-110 text-cream font-semibold text-xs tracking-widest uppercase shadow-lg flex items-center gap-3">
                <Navigation className="h-4 w-4" />
                <span>GET DIRECTIONS</span>
              </div>
            </MagneticButton>
          </a>
        </div>

        {/* Right Column: Stylized Map Card with Animated Marker */}
        <div className="lg:col-span-6 relative rounded-3xl glass-panel p-8 border-caramel/30 overflow-hidden flex flex-col justify-between min-h-[420px]">
          <div className="absolute inset-0 bg-gradient-to-br from-coffee-medium/40 via-espresso-dark to-espresso opacity-90" />

          {/* Grid pattern overlay simulating map routes */}
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#D9B89C_1px,transparent_1px)] [background-size:24px_24px]" />

          <div className="relative z-10 flex justify-between items-start">
            <span className="text-xs font-mono tracking-widest uppercase text-caramel-light bg-caramel/20 px-3 py-1 rounded-full border border-caramel/30">
              Flagship Roastery Map
            </span>
            <span className="text-xs font-mono text-beigeSoft/60">Gwalior, MP</span>
          </div>

          {/* Animated Location Marker in Map Center */}
          <div className="relative z-10 my-auto flex flex-col items-center justify-center py-12">
            <div className="relative flex items-center justify-center">
              <span className="animate-ping absolute inline-flex h-16 w-16 rounded-full bg-caramel-light opacity-40" />
              <div className="w-12 h-12 rounded-full bg-caramel-light text-espresso flex items-center justify-center shadow-[0_0_30px_#D9B89C] z-10">
                <MapPin className="h-6 w-6 fill-espresso" />
              </div>
            </div>
            <p className="font-serif font-bold text-xl text-cream mt-4">12 Anand Nagar</p>
            <p className="text-xs font-mono text-caramel-light">Gwalior, Madhya Pradesh 474002</p>
          </div>

          <div className="relative z-10 pt-4 border-t border-caramel/20 flex justify-between items-center text-xs font-mono text-beigeSoft/60">
            <span>Free Parking Available</span>
            <span>Outdoor Terrace Seating</span>
          </div>
        </div>
      </div>
    </section>
  );
}

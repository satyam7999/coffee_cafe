"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Coffee, ArrowRight, Instagram, Youtube, Twitter, Check } from "lucide-react";
import MagneticButton from "./MagneticButton";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail("");
        setSubscribed(false);
      }, 4000);
    }
  };

  return (
    <footer className="bg-espresso-dark text-cream pt-28 pb-12 px-6 md:px-12 border-t border-caramel/20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Oversized Headline */}
        <div className="mb-20 pb-16 border-b border-caramel/20">
          <span className="text-xs font-mono tracking-[0.4em] uppercase text-caramel-light mb-4 block">
            // Start a Conversation
          </span>
          <h2 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight text-cream leading-none">
            LET'S TALK <br />
            <span className="font-script text-gradient-gold text-6xl sm:text-8xl md:text-9xl font-normal lowercase tracking-normal">
              Over Coffee.
            </span>
          </h2>
        </div>

        {/* Grid Content Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-20">
          {/* Brand & Newsletter Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <Link href="/" className="flex items-center gap-3 mb-6 group">
                <div className="h-10 w-10 rounded-full bg-caramel/30 border border-caramel-light/40 flex items-center justify-center">
                  <Coffee className="h-5 w-5 text-caramel-light" />
                </div>
                <span className="font-serif text-2xl font-bold tracking-wider text-cream">COFFEE CAFÉ</span>
              </Link>

              <p className="text-sm text-beigeSoft/80 font-light max-w-sm mb-8 leading-relaxed">
                Artisanal micro-lot roasting and slow morning rituals crafted in Gwalior. Elevating daily coffee into a memorable sensory experience.
              </p>
            </div>

            {/* Newsletter Subscription Form */}
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-caramel-light block mb-3">
                Join The Coffee Club
              </span>
              <form onSubmit={handleNewsletterSubmit} className="relative max-w-md flex items-center">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="YOUR EMAIL ADDRESS"
                  required
                  className="w-full px-5 py-4 rounded-full bg-coffee-medium/40 border border-caramel/30 text-cream text-xs font-mono tracking-wider placeholder:text-beigeSoft/40 focus:outline-none focus:border-caramel-light transition-colors pr-36"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-caramel to-amberWarm hover:brightness-110 text-cream text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-1.5 shadow-md"
                >
                  {subscribed ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>JOINED!</span>
                    </>
                  ) : (
                    <>
                      <span>JOIN</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <span className="text-xs font-mono uppercase tracking-widest text-caramel-light mb-2">
              Navigation
            </span>
            {[
              { name: "HOME", href: "/" },
              { name: "MENU", href: "/menu" },
              { name: "ABOUT", href: "/about" },
              { name: "STORY", href: "/story" },
              { name: "COFFEE", href: "/coffee" },
              { name: "CONTACT", href: "/contact" },
              { name: "ORDER ONLINE", href: "/order" },
            ].map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-mono tracking-wider text-beigeSoft/80 hover:text-caramel-light transition-colors w-max"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Social & Hours Column */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-caramel-light mb-4 block">
                Hours & Location
              </span>
              <p className="text-sm text-beigeSoft/90 font-mono mb-1">12 Anand Nagar, Gwalior, MP</p>
              <p className="text-xs text-beigeSoft/60 font-mono mb-4">Mon – Sun: 07:00 AM – 10:00 PM</p>
              <p className="text-sm font-bold text-cream font-mono">+91 98765 43210</p>
            </div>

            <div className="mt-8">
              <span className="text-xs font-mono uppercase tracking-widest text-caramel-light mb-4 block">
                Social Channels
              </span>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-coffee-medium/40 hover:bg-caramel text-cream border border-caramel/30 transition-colors"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-coffee-medium/40 hover:bg-caramel text-cream border border-caramel/30 transition-colors"
                >
                  <Youtube className="h-5 w-5" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-coffee-medium/40 hover:bg-caramel text-cream border border-caramel/30 transition-colors"
                >
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 border-t border-caramel/15 flex flex-col sm:flex-row justify-between items-center text-xs font-mono text-beigeSoft/50 gap-4">
          <span>© 2026 COFFEE CAFÉ. All Rights Reserved.</span>
          <div className="flex gap-6">
            <Link href="/story" className="hover:text-beigeSoft transition-colors">OUR STORY</Link>
            <Link href="/menu" className="hover:text-beigeSoft transition-colors">MENU</Link>
            <Link href="/contact" className="hover:text-beigeSoft transition-colors">BARISTA CAREERS</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

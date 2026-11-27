"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Coffee, Menu, X, ShoppingBag, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import MagneticButton from "./MagneticButton";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [easterEggActive, setEasterEggActive] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogoClick = (e: React.MouseEvent) => {
    setClickCount((prev) => {
      const next = prev + 1;
      if (next >= 3) {
        setEasterEggActive(true);
        setTimeout(() => setEasterEggActive(false), 4000);
        return 0;
      }
      return next;
    });
  };

  const navLinks = [
    { name: "HOME", href: "/" },
    { name: "MENU", href: "/menu" },
    { name: "STORY", href: "/story" },
    { name: "COFFEE", href: "/coffee" },
    { name: "CONTACT", href: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "py-3 bg-espresso/80 backdrop-blur-md border-b border-caramel-light/20 shadow-[0_10px_30px_rgba(26,9,5,0.8)]"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo with Easter Egg Click Handler */}
          <div className="relative">
            <Link
              href="/"
              onClick={handleLogoClick}
              data-cursor="button"
              className="flex items-center gap-3 group"
            >
              <div className="h-10 w-10 rounded-full bg-caramel/30 border border-caramel-light/40 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <Coffee className="h-5 w-5 text-caramel-light group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold tracking-wider text-cream group-hover:text-gradient-gold transition-colors">
                  COFFEE CAFÉ
                </span>
                <span className="text-[9px] tracking-[0.25em] text-beigeSoft/70 uppercase -mt-1 font-mono">
                  Gwalior Est. 2018
                </span>
              </div>
            </Link>

            {/* Logo Easter Egg Coffee Bean Particle Explosion */}
            {easterEggActive && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: -20 }}
                exit={{ opacity: 0 }}
                className="absolute left-0 top-12 bg-caramel-light text-espresso px-3 py-1.5 rounded-full text-xs font-bold font-mono tracking-wider shadow-lg flex items-center gap-1.5 z-50 whitespace-nowrap"
              >
                <span>☕ Fresh Bean Magic Unlocked!</span>
              </motion.div>
            )}
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  data-cursor="button"
                  className={`relative text-xs tracking-[0.2em] font-medium transition-colors duration-300 py-1 ${
                    isActive ? "text-caramel-light font-semibold" : "text-cream/80 hover:text-cream"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-caramel-light rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link href="/order" className="hidden sm:block">
              <MagneticButton
                as="div"
                cursorType="order"
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-caramel to-amberWarm hover:from-caramel-light hover:to-caramel text-cream text-xs font-semibold tracking-wider uppercase shadow-[0_4px_20px_rgba(110,52,37,0.4)] border border-amberWarm/30 flex items-center gap-2 group"
              >
                <ShoppingBag className="h-3.5 w-3.5 group-hover:scale-110 transition-transform" />
                <span>ORDER COFFEE</span>
              </MagneticButton>
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className="lg:hidden p-2.5 rounded-full bg-coffee-medium/60 text-cream border border-caramel/30 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Navigation Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 z-40 bg-espresso-dark/98 backdrop-blur-2xl flex flex-col justify-between p-8 md:p-12 lg:hidden pt-28"
          >
            <div className="flex flex-col gap-6">
              <p className="text-xs tracking-[0.3em] text-caramel-light font-mono uppercase">
                // Navigation
              </p>
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + index * 0.08 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-serif text-3xl md:text-5xl font-bold tracking-wide text-cream hover:text-caramel-light transition-colors flex items-center justify-between group"
                  >
                    <span>{link.name}</span>
                    <ArrowRight className="h-6 w-6 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all text-caramel-light" />
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="border-t border-caramel/20 pt-8 flex flex-col gap-4">
              <Link href="/order" onClick={() => setMobileMenuOpen(false)}>
                <button className="w-full py-4 rounded-xl bg-gradient-to-r from-caramel to-amberWarm text-cream font-bold text-sm tracking-widest uppercase flex items-center justify-center gap-2 shadow-lg">
                  <ShoppingBag className="h-4 w-4" />
                  <span>ORDER ONLINE</span>
                </button>
              </Link>
              <div className="flex justify-between text-xs text-beigeSoft/60 tracking-wider font-mono">
                <span>12 Anand Nagar, Gwalior</span>
                <span>Open 7 AM - 10 PM</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

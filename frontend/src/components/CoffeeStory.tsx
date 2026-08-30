"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

export default function CoffeeStory() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const beanY = useTransform(scrollYProgress, [0, 1], [-60, 120]);
  const cupScale = useTransform(scrollYProgress, [0.2, 0.6], [0.85, 1.1]);
  const cupRotate = useTransform(scrollYProgress, [0.2, 0.8], [-8, 8]);

  return (
    <section
      ref={sectionRef}
      className="py-36 px-6 md:px-12 bg-gradient-to-b from-coffee-dark via-espresso-dark to-espresso relative overflow-hidden text-cream"
    >
      {/* Floating Parallax Bean Background Elements */}
      <motion.div
        style={{ y: beanY }}
        className="absolute top-12 left-8 w-24 h-24 opacity-30 pointer-events-none"
      >
        <Image src="/assets/website/coffee-beans-bg.png" alt="Coffee Bean" fill className="object-contain" />
      </motion.div>

      <motion.div
        style={{ y: beanY }}
        className="absolute bottom-16 right-12 w-32 h-32 opacity-40 pointer-events-none"
      >
        <Image src="/assets/website/coffee-beans-bg.png" alt="Coffee Bean" fill className="object-contain" />
      </motion.div>

      <div className="max-w-6xl mx-auto text-center flex flex-col items-center z-10 relative">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-xs font-mono tracking-[0.4em] uppercase text-caramel-light mb-6 block"
        >
          // Philosophy & Ritual
        </motion.span>

        {/* Line 1 */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-serif text-3xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-4 text-cream"
        >
          COFFEE IS MORE THAN A DRINK.
        </motion.h2>

        {/* Line 2 with Editorial Script */}
        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="font-script text-gradient-gold text-5xl sm:text-7xl md:text-9xl mb-10"
        >
          It's a ritual.
        </motion.h3>

        {/* Parallax Central Hero Artwork */}
        <motion.div
          style={{ scale: cupScale, rotate: cupRotate }}
          className="relative w-64 sm:w-80 md:w-96 aspect-square my-8 drop-shadow-[0_30px_60px_rgba(0,0,0,0.85)]"
        >
          <Image
            src="/assets/coffee-white1.png"
            alt="Artisanal Cappuccino Ritual"
            fill
            className="object-contain"
            data-cursor="view"
          />
        </motion.div>

        {/* Supporting Narrative */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-base sm:text-lg md:text-xl text-beigeSoft/90 max-w-2xl font-light leading-relaxed mt-6"
        >
          We believe the quiet morning cup should be sacred. From sustainable high-altitude farms to precise water temperature and hand-pulled espresso extractions—every detail is an obsession.
        </motion.p>
      </div>
    </section>
  );
}

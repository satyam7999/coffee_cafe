"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Instagram, ArrowUpRight } from "lucide-react";

export default function InstagramGrid() {
  const posts = [
    {
      id: 1,
      image: "/assets/website/close-up-view-dark-fresh-roasted-coffee-beans-coffee-beans-background.jpg",
      title: "Fresh Micro-Lot Roast",
      tag: "@coffeecafe.gwl",
    },
    {
      id: 2,
      image: "/assets/website/coffee-footer.jpg",
      title: "Slow Morning Ritual",
      tag: "@coffeecafe.gwl",
    },
    {
      id: 3,
      image: "/assets/website/coffee-footer1.jpg",
      title: "Latte Art Perfection",
      tag: "@coffeecafe.gwl",
    },
    {
      id: 4,
      image: "/assets/website/coffee-texture.jpg",
      title: "Atmospheric Interiors",
      tag: "@coffeecafe.gwl",
    },
  ];

  return (
    <section className="py-28 px-6 md:px-12 bg-espresso-dark relative border-t border-caramel/20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="text-xs font-mono tracking-[0.3em] uppercase text-caramel-light mb-3 block">
              // Social Atmosphere
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-cream tracking-tight">
              FOLLOW THE <br />
              <span className="font-script text-gradient-gold text-5xl md:text-7xl font-normal lowercase tracking-normal">
                Coffee Culture
              </span>
            </h2>
          </div>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="button"
            className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-caramel-light hover:text-cream transition-colors uppercase border-b border-caramel-light/40 pb-1 w-max"
          >
            <Instagram className="h-4 w-4" />
            <span>@COFFEECAFE.GWL ON INSTAGRAM</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Asymmetrical Staggered Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {posts.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              data-cursor="view"
              className="group relative rounded-3xl overflow-hidden aspect-[4/5] glass-panel border-caramel/20 cursor-pointer"
            >
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />

              {/* Hover Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-dark via-espresso/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between p-6">
                <div className="flex justify-end">
                  <div className="w-10 h-10 rounded-full bg-caramel-light/20 backdrop-blur-md flex items-center justify-center text-cream">
                    <Instagram className="h-5 w-5" />
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-caramel-light tracking-widest block mb-1">
                    {post.tag}
                  </span>
                  <h4 className="font-serif font-bold text-lg text-cream mb-2">{post.title}</h4>
                  <span className="text-xs font-medium text-cream/90 flex items-center gap-1">
                    <span>VIEW POST</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

export default function Marquee() {
  const items = [
    "SPECIALTY COFFEE",
    "FRESHLY ROASTED",
    "HANDCRAFTED BREWS",
    "SLOW ROASTED BEANS",
    "COFFEE CULTURE",
    "SINGLE ORIGIN",
    "ARTISANAL MICRO-LOTS",
  ];

  return (
    <div className="w-full bg-caramel border-y border-caramel-light/30 py-4 overflow-hidden shadow-[0_10px_30px_rgba(26,9,5,0.6)]">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] pointer-events-auto">
        {/* Render 3 sets for seamless infinite loop */}
        {[...Array(3)].map((_, setIdx) => (
          <div key={setIdx} className="flex items-center gap-8 px-4">
            {items.map((item, idx) => (
              <div key={idx} className="flex items-center gap-8">
                <span className="font-serif text-lg md:text-2xl font-bold tracking-widest text-cream uppercase whitespace-nowrap">
                  {item}
                </span>
                <span className="text-caramel-light text-xl">✦</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

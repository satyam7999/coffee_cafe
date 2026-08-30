/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        espresso: {
          DEFAULT: "#1A0905",
          dark: "#120603",
          light: "#2A1009",
        },
        coffee: {
          DEFAULT: "#2A1009",
          dark: "#1D0B06",
          medium: "#3A1710",
        },
        mocha: "#3A1710",
        caramel: {
          DEFAULT: "#6E3425",
          light: "#8B4533",
        },
        amberWarm: "#9A5B45",
        beigeSoft: "#D9B89C",
        cream: {
          DEFAULT: "#F4EFE9",
          dark: "#E8DFD5",
          light: "#FAF8F5",
        },
        ivory: "#FAF8F5",
        goldAccent: "#C59B6C",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        script: ["var(--font-script)", "Great Vibes", "cursive"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-12px) rotate(3deg)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulseGlow: "pulseGlow 4s ease-in-out infinite",
        marquee: "marquee 35s linear infinite",
      },
    },
  },
  plugins: [],
};

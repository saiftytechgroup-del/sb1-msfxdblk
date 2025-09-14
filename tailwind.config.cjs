/** @type {import('tailwindcss').Config} */
module.exports = {
  // Tailwind v4 works with zero-config; we keep a small theme extension.
  theme: {
    extend: {
      colors: { brand: { bg: "#0B0F14", neon: "#39FF14", gold: "#F2C94C" } },
      boxShadow: { glow: "0 0 24px rgba(57,255,20,0.35)" }
    }
  },
  plugins: [],
};
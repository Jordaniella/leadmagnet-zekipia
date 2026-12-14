import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#050606",
          900: "#080A0A",
          850: "#0B0F0D",
          800: "#101513",
          700: "#17201B",
        },
        // Site de vente : noir profond et vert du logo.
        night: "#070806",
        panel: "#10120E",
        volt: "#C1FF00",
        mist: "#B3B9A9",
        alert: "#FF5A4F",
        limefit: {
          50: "#F4FFE5",
          100: "#E7FFC0",
          300: "#C8FF55",
          400: "#B7F932",
          500: "#A8F31E",
          600: "#7DD111",
        },
      },
      boxShadow: {
        glow: "0 0 60px rgba(183, 249, 50, 0.22)",
        'glow-sm': "0 0 30px rgba(183, 249, 50, 0.18)",
        volt: "0 0 0 1px rgba(255,255,255,.25) inset, 0 0 22px rgba(193,255,0,.28)",
        'volt-lg': "0 0 0 1px rgba(255,255,255,.3) inset, 0 0 38px rgba(193,255,0,.45)",
        card: "0 24px 80px rgba(0, 0, 0, 0.36)",
      },
      backgroundImage: {
        'volt-fade': "linear-gradient(100deg, #C1FF00 0%, #D8FF5C 55%, #9BE000 100%)",
        'panel-sheen': "radial-gradient(120% 90% at 0% 0%, #2A2F22 0%, #12140F 45%, #0B0C0A 100%)",
        'radial-lime': "radial-gradient(circle at 50% 0%, rgba(183,249,50,0.22), transparent 38%)",
        'soft-grid': "linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px)",
      },
      keyframes: {
        marquee: {
          to: { transform: "translateX(-50%)" },
        },
        scene: {
          from: { opacity: "0", transform: "translateY(18px) scale(.97)" },
          to: { opacity: "1", transform: "none" },
        },
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        scene: "scene .4s cubic-bezier(.2,.8,.2,1)",
      },
      fontFamily: {
        archivo: ["var(--font-archivo)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;

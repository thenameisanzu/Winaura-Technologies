import type { Config } from "tailwindcss";

// Design tokens live in globals.css as CSS variables; Tailwind just maps to them.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--ink) / <alpha-value>)",
        "ink-2": "rgb(var(--ink-2) / <alpha-value>)",
        bone: "rgb(var(--bone) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        glow: "rgb(var(--glow) / <alpha-value>)",
      },
      fontFamily: {
        display: ["'Bricolage Grotesque Variable'", "system-ui", "sans-serif"],
        sans: ["'Inter Variable'", "system-ui", "sans-serif"],
        serif: ["'Instrument Serif'", "Georgia", "serif"],
      },
      screens: { xs: "420px" },
      keyframes: {
        marquee: { to: { transform: "translateX(-50%)" } },
        spin360: { to: { transform: "rotate(360deg)" } },
        float: {
          "0%,100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(0,-14px,0)" },
        },
        drift: {
          "0%,100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(6%,-5%,0) scale(1.12)" },
        },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        "marquee-slow": "marquee 60s linear infinite",
        spin360: "spin360 40s linear infinite",
        "spin360-rev": "spin360 60s linear infinite reverse",
        float: "float 7s ease-in-out infinite",
        drift: "drift 18s ease-in-out infinite",
        orbit: "spin360 55s linear infinite",
        "orbit-rev": "spin360 55s linear infinite reverse",
        "orbit-slow": "spin360 90s linear infinite reverse",
      },
    },
  },
  plugins: [],
};
export default config;

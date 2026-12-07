import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--c-bg) / <alpha-value>)",
        "bg-soft": "rgb(var(--c-bg-soft) / <alpha-value>)",
        panel: "rgb(var(--c-panel) / <alpha-value>)",
        line: "rgb(var(--c-line) / <alpha-value>)",
        fg: "rgb(var(--c-fg) / <alpha-value>)",
        muted: "rgb(var(--c-muted) / <alpha-value>)",
        cyan: "rgb(var(--c-cyan) / <alpha-value>)",
        pink: "rgb(var(--c-pink) / <alpha-value>)",
        violet: "rgb(var(--c-violet) / <alpha-value>)",
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "PingFang SC",
          "Hiragino Sans GB",
          "Microsoft YaHei",
          "Noto Sans SC",
          "system-ui",
          "sans-serif",
        ],
        jp: ["var(--font-jp)", "var(--font-sans)", "sans-serif"],
        display: ["var(--font-display)", "var(--font-jp)", "sans-serif"],
        manga: ["var(--font-manga)", "var(--font-jp)", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 24px rgba(53, 230, 255, 0.18)",
        "glow-pink": "0 0 28px rgba(255, 92, 200, 0.18)",
        panel: "0 18px 50px -24px rgba(0, 0, 0, 0.85)",
        comic: "6px 6px 0 0 rgb(var(--c-shadow))",
        "comic-sm": "3px 3px 0 0 rgb(var(--c-shadow))",
      },
      backgroundImage: {
        "grid-fine":
          "linear-gradient(to right, rgb(var(--c-line) / 0.55) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--c-line) / 0.55) 1px, transparent 1px)",
      },
      backgroundSize: {
        "grid-fine": "44px 44px",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(2%, -2%, 0) scale(1.04)" },
        },
        scan: {
          from: { transform: "translateY(-100%)" },
          to: { transform: "translateY(100vh)" },
        },
        "pulse-ring": {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.03)" },
        },
        shimmer: {
          from: { backgroundPosition: "200% 0" },
          to: { backgroundPosition: "-200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up .6s cubic-bezier(.22,.61,.36,1) both",
        "fade-in": "fade-in .5s ease-out both",
        drift: "drift 18s ease-in-out infinite",
        scan: "scan 9s linear infinite",
        "pulse-ring": "pulse-ring 5s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;

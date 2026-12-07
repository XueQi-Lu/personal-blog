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
        mono: [
          "var(--font-mono)",
          "Noto Sans SC",
          "PingFang SC",
          "Microsoft YaHei",
          "monospace",
        ],
        display: [
          "var(--font-display)",
          "Noto Sans SC",
          "PingFang SC",
          "Microsoft YaHei",
          "sans-serif",
        ],
      },
      boxShadow: {
        print: "4px 4px 0 0 rgb(var(--c-shadow) / 0.16)",
        "print-sm": "2px 2px 0 0 rgb(var(--c-shadow) / 0.16)",
        panel: "0 18px 50px -24px rgba(0, 0, 0, 0.7)",
      },
      backgroundImage: {
        "grid-fine":
          "linear-gradient(to right, rgb(var(--c-line) / 0.5) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--c-line) / 0.5) 1px, transparent 1px)",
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
        "fade-up": "fade-up .55s cubic-bezier(.22,.61,.36,1) both",
        "fade-in": "fade-in .45s ease-out both",
        drift: "drift 22s ease-in-out infinite",
        scan: "scan 11s linear infinite",
        "pulse-ring": "pulse-ring 5s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;

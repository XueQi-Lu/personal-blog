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
        accent: "rgb(var(--c-accent) / <alpha-value>)",
        azure: "rgb(var(--c-azure) / <alpha-value>)",
        gold: "rgb(var(--c-gold) / <alpha-value>)",
        shadow: "rgb(var(--c-shadow) / <alpha-value>)",
        nav: "rgb(var(--c-nav) / <alpha-value>)",
        "nav-soft": "rgb(var(--c-nav-soft) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "PingFang SC", "Microsoft YaHei", "serif"],
        brush: ["var(--font-brush)", "Noto Serif SC", "cursive"],
        hand: ["var(--font-hand)", "Ma Shan Zheng", "cursive"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        paper: "0 18px 34px -26px rgb(var(--c-shadow) / 0.6)",
        "paper-sm": "0 10px 22px -20px rgb(var(--c-shadow) / 0.55)",
        lift: "0 26px 44px -28px rgb(var(--c-shadow) / 0.7)",
      },
      borderRadius: {
        torn: "16px 8px 18px 10px / 10px 18px 8px 16px",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;

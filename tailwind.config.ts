import type { Config } from "tailwindcss";

/**
 * Design system — dark premium.
 * Near-black navy ground (#05080F / #0A0F1C), white/slate type,
 * ONE accent: teal #2DD4BF, used sparingly (eyebrows, numerals,
 * active states, key metrics, focus). Everything else is neutral.
 * Type: one sans family, weight/size hierarchy; mono for labels,
 * numerals and metrics. System fonts only — no third-party requests.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          600: "#22345A",
          700: "#16233D",
          800: "#0E1628",
          900: "#0A0F1C",
          950: "#05080F",
        },
        accent: { 300: "#5EEAD4", 400: "#2DD4BF", 500: "#14B8A6", 600: "#0D9488", 700: "#0F766E" },
        ink: "#F1F5F9",
        muted: "#94A3B8",
        faint: "#64748B",
        line: "rgba(148,163,184,0.14)",
        surface: "#0A0F1C",
      },
      fontFamily: {
        display: [
          "-apple-system",
          "BlinkMacSystemFont",
          "'Segoe UI'",
          "Roboto",
          "'Helvetica Neue'",
          "Arial",
          "'Noto Nastaliq Urdu'",
          "'Noto Naskh Arabic'",
          "Tahoma",
          "sans-serif",
        ],
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "'Segoe UI'",
          "Roboto",
          "'Helvetica Neue'",
          "Arial",
          "'Noto Nastaliq Urdu'",
          "'Noto Naskh Arabic'",
          "Tahoma",
          "sans-serif",
        ],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      boxShadow: {
        card: "0 1px 0 rgba(255,255,255,0.03) inset, 0 12px 32px -16px rgba(0,0,0,0.7)",
        lift: "0 1px 0 rgba(255,255,255,0.04) inset, 0 24px 48px -20px rgba(0,0,0,0.85), 0 0 0 1px rgba(45,212,191,0.14)",
        glow: "0 0 80px -20px rgba(45,212,191,0.35)",
      },
      maxWidth: { site: "78rem" },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(18px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both",
      },
    },
  },
  plugins: [],
};

export default config;

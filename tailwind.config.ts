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
        // Theme-variable colours (channels set in globals.css per
        // [data-theme="night" | "day" | "mid"]).
        navy: {
          600: "rgb(var(--navy-600) / <alpha-value>)",
          700: "rgb(var(--navy-700) / <alpha-value>)",
          800: "rgb(var(--navy-800) / <alpha-value>)",
          900: "rgb(var(--navy-900) / <alpha-value>)",
          950: "rgb(var(--navy-950) / <alpha-value>)",
        },
        accent: {
          300: "rgb(var(--accent-300) / <alpha-value>)",
          400: "rgb(var(--accent-400) / <alpha-value>)",
          500: "rgb(var(--accent-500) / <alpha-value>)",
          600: "rgb(var(--accent-600) / <alpha-value>)",
          700: "rgb(var(--accent-700) / <alpha-value>)",
        },
        slate: {
          100: "rgb(var(--slate-100) / <alpha-value>)",
          200: "rgb(var(--slate-200) / <alpha-value>)",
          300: "rgb(var(--slate-300) / <alpha-value>)",
          500: "rgb(var(--slate-500) / <alpha-value>)",
        },
        white: "rgb(var(--white) / <alpha-value>)",
        ink: "rgb(var(--slate-100) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        faint: "rgb(var(--faint) / <alpha-value>)",
        line: "rgb(var(--line) / 0.14)",
        surface: "rgb(var(--navy-900) / <alpha-value>)",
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

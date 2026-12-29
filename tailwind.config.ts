import type { Config } from "tailwindcss";

/**
 * Design system
 * Palette: deep navy (primary) + white/slate neutrals + teal accent (sparing).
 * Type: one sans family, weight/size hierarchy; mono for labels and metrics.
 * System fonts only — no CDN fonts, no third-party requests.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          600: "#1D3A5F",
          700: "#16305A",
          800: "#10233F",
          900: "#0A1628",
          950: "#060D1A",
        },
        accent: { 500: "#0D9488", 600: "#0F766E", 700: "#115E59" },
        ink: "#0F172A",
        muted: "#52627A",
        line: "#E2E8F0",
        surface: "#F8FAFC",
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
          "'PingFang SC'",
          "'Microsoft YaHei'",
          "'Noto Sans SC'",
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
          "'PingFang SC'",
          "'Microsoft YaHei'",
          "'Noto Sans SC'",
          "sans-serif",
        ],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(10,22,40,.05)",
        lift: "0 8px 24px -12px rgba(10,22,40,.18)",
      },
      maxWidth: { site: "72rem" },
    },
  },
  plugins: [],
};

export default config;

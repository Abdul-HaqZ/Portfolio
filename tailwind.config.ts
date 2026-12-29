import type { Config } from "tailwindcss";

/**
 * Editorial light theme: warm paper, deep pine green, amber accent.
 * System font stacks only — no CDN fonts, no third-party requests.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: { 50: "#FCFAF5", 100: "#F7F2E7", 200: "#EFE6D2", 300: "#E2D3B4" },
        pine: { 500: "#2F6B4F", 600: "#24573F", 700: "#1B4432", 800: "#143326", 900: "#0D241B" },
        amber2: { 500: "#C08A2D", 600: "#9A6E1F", 700: "#7A5614" },
        ink: "#1E2A24",
        muted: "#5A6B61",
      },
      fontFamily: {
        display: ["Georgia", "'Iowan Old Style'", "'Times New Roman'", "serif"],
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "'Segoe UI'",
          "Roboto",
          "'Helvetica Neue'",
          "Arial",
          // Arabic / Urdu script
          "'Noto Nastaliq Urdu'",
          "'Noto Naskh Arabic'",
          "Tahoma",
          // Simplified Chinese
          "'PingFang SC'",
          "'Microsoft YaHei'",
          "'Noto Sans SC'",
          "sans-serif",
        ],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(20,51,38,.06), 0 12px 32px -16px rgba(20,51,38,.22)",
        lift: "0 2px 4px rgba(20,51,38,.08), 0 24px 48px -20px rgba(20,51,38,.32)",
      },
      maxWidth: { site: "72rem" },
    },
  },
  plugins: [],
};

export default config;

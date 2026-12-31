import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        nebula: {
          950: "#100D1D", // Primary background (deep cosmic purple)
          900: "#17132B", // Secondary surfaces (dark plum)
          850: "#1C1733",
          800: "#211A38", // Elevated cards (dark violet-blue)
          750: "#281F43",
          700: "#2F254E",
          600: "#43356E",
          500: "#5B4A94",
          border: "#2E254A",
          borderHover: "#4A3B75",
        },
        ocean: {
          950: "#07151E",
          900: "#0C202B", // Network workspace (deep ocean blue)
          850: "#102937",
          800: "#163749",
          700: "#1E485F",
          border: "#1C3C4E",
        },
        electric: {
          400: "#A78BFA",
          500: "#8B5CF6", // Primary accent (electric violet)
          600: "#7C3AED",
          700: "#6D28D9",
        },
        cyanGlow: {
          400: "#38BDF8",
          500: "#22D3EE", // Secondary accent (cyan)
          600: "#06B6D4",
        },
        lavender: {
          400: "#D8B4FE",
          500: "#C084FC", // Lavender highlights
          600: "#A855F7",
        },
        status: {
          healthy: "#34D399", // Teal-green
          warning: "#FBBF24", // Amber
          failure: "#F87171", // Clear red
          disabled: "#64748B",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        mono: [
          "JetBrains Mono",
          "Fira Code",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      boxShadow: {
        "glow-violet": "0 0 25px -5px rgba(139, 92, 246, 0.4)",
        "glow-cyan": "0 0 25px -5px rgba(34, 211, 238, 0.4)",
        "glow-card": "0 8px 32px 0 rgba(10, 8, 20, 0.5)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "ping-slow": "ping 2s cubic-bezier(0, 0, 0.2, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;

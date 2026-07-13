import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0F766E",
          50: "#E6F5F3",
          100: "#CCEBE7",
          400: "#14A398",
          500: "#0F766E",
          600: "#0C5F59",
          700: "#094943",
        },
        accent: {
          DEFAULT: "#D97706",
          400: "#F59E0B",
          500: "#D97706",
          600: "#B45309",
        },
        navy: {
          DEFAULT: "#1E3A5F",
          600: "#1E3A5F",
          700: "#16293F",
          900: "#0D1A2B",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        bengali: ["var(--font-bengali)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
      },
      boxShadow: {
        card: "0 2px 10px 0 rgba(15, 118, 110, 0.08)",
        "card-hover": "0 12px 28px -6px rgba(15, 118, 110, 0.25)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-468px 0" },
          "100%": { backgroundPosition: "468px 0" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.6s ease-out both",
        shimmer: "shimmer 1.4s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;

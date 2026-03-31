import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Design tokens
        bg: {
          primary: "#050508",
          secondary: "#0c0c12",
          card: "#10101a",
          hover: "#16162a",
        },
        accent: {
          blue: "#4f8ef7",
          purple: "#8b5cf6",
          cyan: "#22d3ee",
          glow: "rgba(79,142,247,0.15)",
        },
        text: {
          primary: "#f0f0f8",
          secondary: "#9090a8",
          muted: "#5a5a70",
        },
        border: {
          subtle: "rgba(255,255,255,0.06)",
          accent: "rgba(79,142,247,0.3)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-glow":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(79,142,247,0.18), transparent)",
        "card-shine":
          "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 50%)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          from: { backgroundPosition: "200% center" },
          to: { backgroundPosition: "-200% center" },
        },
      },
      boxShadow: {
        card: "0 0 0 1px rgba(255,255,255,0.06), 0 4px 24px rgba(0,0,0,0.4)",
        "card-hover":
          "0 0 0 1px rgba(79,142,247,0.3), 0 8px 40px rgba(79,142,247,0.12)",
        glow: "0 0 40px rgba(79,142,247,0.25)",
        "glow-sm": "0 0 20px rgba(79,142,247,0.15)",
      },
    },
  },
  plugins: [],
};

export default config;

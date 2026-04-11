import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-outfit)", "system-ui", "sans-serif"],
        body: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-jet-mono)", "monospace"],
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        /* Core Brand (Dark mode primary) */
        brand: {
          950: "#030b1a", // Deep space
          900: "#0a1628", // Surface
          800: "#0f2341", // Card
          700: "#1a365d", // Muted
          600: "#2c5282", // Slate
          500: "#4299e1", // Brand Blue
          400: "#63b3ed", // Sky
          300: "#90cdf4", // Air
          200: "#bee3f8", // Mist
        },
        /* Light mode extensions */
        light: {
          /* Backgrounds */
          bg:             "#F7FAFF",   // general page background
          panel:          "#E6F4FF",   // About right-panel
          tint:           "#E8FDFC",   // accent tint (badges, pills)
          /* Typography */
          heading:        "#0F1D35",   // h1, h2
          body:           "#3A5272",   // body copy
          muted:          "#4A6490",   // eyebrows, labels, captions
          secondary:      "#1E3A5F",   // badge text, secondary headings
          "stat-label":   "#5A7090",   // stat labels
          /* Accent */
          cyan:           "#00C9C8",   // primary brand accent
          blue:           "#0097B2",   // secondary / inline accent
          stat:           "#00B4CC",   // stat numbers
          "tint-text":    "#006D6C",   // text on accent-tint backgrounds
          "tint-border":  "#9EE8E7",   // accent-tint border
          /* Borders */
          border:         "#C0D4E8",   // card / surface borders
          divider:        "#C8D8EC",   // section dividers
          "badge-border": "#BDD4F0",   // badge / pill borders
        },
        /* Functional Accents */
        cyan: {
          electric: "#00e5ff",
          muted:    "#00b8d4",
          soft:     "#38bdf8",
        },
        amber: {
          vibrant:  "#facc15",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "grid-pattern": "radial-gradient(circle, rgba(0,229,255,0.05) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "32px 32px",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "fade-up": "fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "float": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        glow: {
          "0%": { opacity: "0.5", filter: "brightness(1)" },
          "100%": { opacity: "1", filter: "brightness(1.5)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

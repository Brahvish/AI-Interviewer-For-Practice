/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: "#0A0B0D",
          surface: "#14161A",
          "surface-2": "#1C1F24",
        },
        border: {
          DEFAULT: "#26292F",
          subtle: "#1E2025",
        },
        ink: {
          primary: "#F2F1ED",
          secondary: "#9A9CA3",
          tertiary: "#5F6168",
        },
        ace: {
          DEFAULT: "#C9A463",
          hover: "#DCB97A",
          muted: "#8A734B",
        },
        sage: {
          DEFAULT: "#5FA88A",
          bg: "#16241F",
        },
        terracotta: {
          DEFAULT: "#C2685A",
          bg: "#261A18",
        },
        steel: {
          DEFAULT: "#6F8FB3",
          bg: "#181F26",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Inter",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "SF Mono",
          "Menlo",
          "Consolas",
          "Liberation Mono",
          "monospace",
        ],
      },
      borderRadius: {
        sm: "6px",
        DEFAULT: "10px",
        lg: "14px",
        xl: "20px",
      },
      boxShadow: {
        card: "0 1px 0 0 rgba(255,255,255,0.03) inset, 0 8px 24px -8px rgba(0,0,0,0.5)",
        lift: "0 16px 40px -12px rgba(0,0,0,0.6)",
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in-right": {
          "0%": { opacity: "0", transform: "translateX(12px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
        "slide-in-right": "slide-in-right 0.35s ease-out both",
      },
    },
  },
  plugins: [],
};

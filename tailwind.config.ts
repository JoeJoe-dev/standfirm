import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        violet:          "#6C3FC5",
        "violet-deep":   "#4E2D9B",
        "violet-light":  "#8B5CF6",
        "violet-pale":   "#EDE9FE",
        coral:           "#F4845F",
        "coral-deep":    "#E8623A",
        lavender:        "#F3F0FF",
        teal:            "#3ECFCF",
        amber:           "#F59E0B",
      },
      fontFamily: {
        display: ["'Plus Jakarta Sans'", "sans-serif"],
        body:    ["'Nunito'",            "sans-serif"],
      },
      keyframes: {
        fadeUp:     { "0%":{ opacity:"0", transform:"translateY(16px)" }, "100%":{ opacity:"1", transform:"translateY(0)" } },
        slideRight: { "0%":{ opacity:"0", transform:"translateX(-16px)"},"100%":{ opacity:"1", transform:"translateX(0)" } },
        pulse2:     { "0%,100%":{ opacity:"1" }, "50%":{ opacity:"0.35" } },
        scaleIn:    { "0%":{ opacity:"0", transform:"scale(0.92)" }, "100%":{ opacity:"1", transform:"scale(1)" } },
        fadeIn:     { "0%":{ opacity:"0" }, "100%":{ opacity:"1" } },
        shimmer:    { "0%":{ backgroundPosition:"-200% 0" }, "100%":{ backgroundPosition:"200% 0" } },
      },
      animation: {
        "fade-up":    "fadeUp 0.45s ease both",
        "slide-right":"slideRight 0.4s ease both",
        "pulse2":     "pulse2 2s ease infinite",
        "scale-in":   "scaleIn 0.4s ease both",
        "fade-in":    "fadeIn 0.35s ease both",
        "shimmer":    "shimmer 2.5s infinite linear",
      },
      backgroundImage: {
        "violet-gradient": "linear-gradient(135deg,#6C3FC5 0%,#4E2D9B 100%)",
        "coral-gradient":  "linear-gradient(135deg,#F4845F 0%,#E8623A 100%)",
        "hero-gradient":   "linear-gradient(160deg,#6C3FC5 0%,#3D1F8F 50%,#1A0E3D 100%)",
      },
    },
  },
  plugins: [],
};
export default config;

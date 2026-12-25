/** @type {import('tailwindcss').Config} */
// PESTIRO admin theme. The panel's markup was written for a dark surface
// (ink-* backgrounds, slate-* and white text, white/[x] hairlines); rather than
// touch ~1,000 class names, this config re-points those palette names at the
// PESTIRO brandbook so the same markup renders light: ink-* are the ivory/beige
// surfaces, slate-* and "white" are the olive text and hairline tones, brand-*
// is the gold. "ivory" is the true light colour for text on dark buttons.
// Brandbook: Pistachio #A8B98A, Ivory #F8F7F1, Olive #6B7656, Beige #DCC9A6, Gold #B99756.
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Vazirmatn", "Tahoma", "sans-serif"],
        latin: ["Montserrat", "sans-serif"],
      },
      colors: {
        // Surfaces, light to darker (ink-950 is the page background).
        ink: {
          950: "#F8F7F1",
          900: "#F3F1E8",
          850: "#FFFFFF",
          800: "#F1EEE3",
          700: "#E7E0CE",
          600: "#DCC9A6",
        },
        // Text and hairlines: "white" and slate-100/200 are the darkest olive.
        white: "#2B3122",
        ivory: "#F8F7F1",
        slate: {
          100: "#1F2418",
          200: "#2B3122",
          300: "#3D4630",
          400: "#4F5840",
          500: "#6B7656",
          600: "#878D74",
          700: "#B4B6A2",
          800: "#DCD8C8",
          900: "#EFEBDF",
        },
        olive: { 500: "#6B7656", 700: "#3D4630", 900: "#2B3122" },
        pistachio: "#A8B98A",
        beige: "#DCC9A6",
        // Gold. 300/200 are the readable dark-gold text tones on ivory.
        brand: {
          50: "#FBF7EE",
          100: "#5E4A20",
          200: "#7A5F2B",
          300: "#8A6E35",
          400: "#C6A867",
          500: "#B99756",
          600: "#A3834A",
          700: "#8A6E35",
        },
        titanium: "#6B7656",
        silver: "#B4B6A2",
        "fog-white": "#F8F7F1",
        warning: "#A9791C",
        danger: "#B0472F",
        success: "#4E7A3A",
      },
      boxShadow: {
        // Kept only for the admin panel — the storefront's brand book rejects
        // shadows in favor of borders, but this is internal tooling, not a
        // customer-facing surface, and the glow is toned down from the
        // template's green version to match cyan at lower opacity.
        glow: "0 0 24px -10px rgba(185, 151, 86, 0.45)",
        "glow-lg": "0 0 60px -16px rgba(185, 151, 86, 0.4)",
        card: "0 20px 50px -34px rgba(47, 53, 38, 0.45)",
        lift: "0 30px 70px -40px rgba(47, 53, 38, 0.55)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(.92)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        "pulse-ring": {
          "0%": { boxShadow: "0 0 0 0 rgba(185,151,86,.4)" },
          "70%": { boxShadow: "0 0 0 10px rgba(185,151,86,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(185,151,86,0)" },
        },
        // floaty / spin-slow / marquee-x deliberately dropped — an admin
        // panel staff look at for hours shouldn't have floating chrome.
      },
      animation: {
        "fade-up": "fade-up .5s cubic-bezier(.22,1,.36,1) both",
        "fade-in": "fade-in .6s ease both",
        "scale-in": "scale-in .5s cubic-bezier(.22,1,.36,1) both",
        shimmer: "shimmer 2.5s linear infinite",
        "pulse-ring": "pulse-ring 2s cubic-bezier(.4,0,.6,1) infinite",
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(.22,1,.36,1)",
      },
    },
  },
  plugins: [],
};

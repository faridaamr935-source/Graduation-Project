/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FAF3E7",
        paper: "#FFFDF8",
        coffee: "#5C3A21",
        "coffee-dark": "#3E2712",
        maroon: "#8B3A3A",
        gold: "#C9A227",
        ink: "#2E1F14",
        "ink-light": "#8A7967",
        darkbg: "#1F1811",
        darkcard: "#2B2119",
        darkborder: "#4A3826",
        darktext: "#F5EBDD",
        "darktext-light": "#C9B79C",
      },
      fontFamily: {
        serif: ["'Playfair Display'", "serif"],
        sans: ["'Nunito Sans'", "sans-serif"],
      },
      boxShadow: {
        book: "0 6px 18px -4px rgba(92, 58, 33, 0.25)",
        "book-hover": "0 12px 28px -6px rgba(92, 58, 33, 0.35)",
      },
    },
  },
  plugins: [],
}
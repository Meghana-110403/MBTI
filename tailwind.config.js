/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bgSolid: "#14152a",
        bgElevated: "#1d1f38",
        bgCard: "#20223f",
        line: "rgba(243,241,234,0.09)",
        ink: "#f4f1e8",
        inkDim: "#b9b6d6",
        inkFaint: "#7d7aa0",
        gold: "#e7b34b",
        goldDim: "#c99a3d",
        teal: "#5fd9c4",
        rose: "#e08a8a",
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        sans: ["Manrope", "system-ui", "sans-serif"],
        mono: ["'IBM Plex Mono'", "ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "0 20px 60px -20px rgba(0,0,0,0.6)",
      },
      keyframes: {
        spin90: { from: { transform: "rotate(0deg)" }, to: { transform: "rotate(360deg)" } },
        letterIn: { to: { opacity: 1, transform: "translateY(0)" } },
        fadein: {
          from: { opacity: 0, transform: "translateY(8px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        "spin-slow": "spin90 90s linear infinite",
        "spin-slow-rev": "spin90 60s linear infinite reverse",
        "letter-in": "letterIn .5s ease forwards",
        fadein: "fadein .5s ease both",
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#FDF7FA",
        surface: "#FFFFFF",
        ink: "#3A2E34",
        muted: "#6B5B63",
        mist: "#EAF2FB",
        gold: {
          50: "#FBF6E9",
          100: "#F3E6C4",
          200: "#E7D3A1",
          300: "#D9BC7C",
          400: "#C9A65C",
          500: "#B8913F",
          600: "#A07A28",
          700: "#8A6D1F",
          800: "#6F571A",
          900: "#5A4615",
        },
        rose: {
          50: "#FFF5F8",
          100: "#FCE8EF",
          200: "#F6D1DF",
          300: "#EDB4C9",
          400: "#DE8FAE",
          500: "#C96E92",
          600: "#AC5578",
          700: "#8E4361",
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "sans-serif"],
        sans: ['"Plus Jakarta Sans"', "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 45px -24px rgba(90, 70, 21, 0.35)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 700ms cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
}

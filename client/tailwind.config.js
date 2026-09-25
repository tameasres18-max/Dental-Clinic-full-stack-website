/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Manrope", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
      },
      colors: {
        ink: {
          950: "#05060d",
          900: "#0a0b14",
          850: "#101322",
          800: "#15192a",
        },
        accent: {
          violet: "#8b5cf6",
          pink: "#ec4899",
          cyan: "#22d3ee",
        },
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(139, 92, 246, 0.25), 0 24px 80px rgba(139, 92, 246, 0.18)",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(16px, -20px, 0) scale(1.05)" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        drift: "drift 12s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

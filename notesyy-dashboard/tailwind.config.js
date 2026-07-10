/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        lavender: {
          50: "#F8F6FE",
          100: "#F0ECFC",
          200: "#E1D9F9",
          300: "#CBBEF3",
          400: "#AC97EA",
          500: "#8B72DE",
          600: "#7259C9",
          700: "#5D47A6",
          800: "#4A3A85",
          900: "#3B2F69",
        },
        ink: {
          900: "#1B1730",
          800: "#241F3D",
          700: "#332C54",
          500: "#635C7E",
          400: "#8A83A0",
          300: "#B4AEC6",
          200: "#DAD6E8",
          100: "#EDEAF6",
        },
      },
      fontFamily: {
        display: ['"Outfit"', "sans-serif"],
        body: ['"Inter"', "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 10px rgba(91, 70, 165, 0.06)",
        card: "0 1px 2px rgba(91, 70, 165, 0.04), 0 8px 24px rgba(91, 70, 165, 0.06)",
        glow: "0 12px 40px rgba(139, 114, 222, 0.22)",
      },
      borderRadius: {
        "2.5xl": "1.375rem",
        "3.5xl": "1.75rem",
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        playfair: ["Playfair", "serif"],
        lato: ["Lato", "sans-serif"],
      },
      colors: {
        // Cores específicas do projeto
        "rosa-claro": "#FCF7F7",
        "rosa-escuro": "#FCD6DA",

        c1: "#FCEFF1",
        c2: "#FCD6DA",
        c3: "#FCBDC4",
        c4: "#FAA2AB",
        c5: "#F78891",
        c6: "#F2555F",
        c7: "#ED1B24",
        c8: "#BF0F17",
        c9: "#9E080F",
        c10: "#660407",
        c11: "#260101",

        g0: "#ffffff",
        g1: "#FAFAFA",
        g2: "#E8E8E8",
        g3: "#D1D1D1",
        g4: "#B5B5B5",
        g5: "#9E9E9E",
        g6: "#878787",
        g7: "#707070",
        g8: "#595959",
        g9: "#383838",
        g10: "#1F1F1F",
        g11: "#030303",
      },
    },
  },
  plugins: [
    // Plugin para criar classes completas de tipografia
    function ({ addUtilities, theme }) {
      const typographyUtilities = {
        ".text-font-1-xxl": {
          "font-family": theme("fontFamily.playfair"),
          "font-size": "4rem",
          "line-height": "4.5rem",
          "font-weight": "600",
        },
        ".text-font-1-xl": {
          "font-family": theme("fontFamily.playfair"),
          "font-size": "2rem",
          "line-height": "2.5rem",
          "font-weight": "600",
        },

        ".text-font-2-xl": {
          "font-family": theme("fontFamily.lato"),
          "font-size": "2rem",
          "line-height": "2.5rem",
          "font-weight": "400",
        },
        ".text-font-1-l": {
          "font-family": theme("fontFamily.playfair"),
          "font-size": "1.5rem",
          "line-height": "2.25rem",
          "font-weight": "400",
        },
        ".text-font-2-l": {
          "font-family": theme("fontFamily.lato"),
          "font-size": "1.5rem",
          "line-height": "2.25rem",
          "font-weight": "400",
        },
        ".text-font-2-l-b": {
          "font-family": theme("fontFamily.lato"),
          "font-size": "1.5rem",
          "line-height": "2.25rem",
          "font-weight": "500",
        },
        ".text-font-1-m": {
          "font-family": theme("fontFamily.playfair"),
          "font-size": "1.125rem",
          "line-height": "1.5rem",
          "font-weight": "400",
        },
        ".text-font-1-m-b": {
          "font-family": theme("fontFamily.playfair"),
          "font-size": "1.125rem",
          "line-height": "1.5rem",
          "font-weight": "500",
        },
        ".text-font-2-m": {
          "font-family": theme("fontFamily.lato"),
          "font-size": "1.125rem",
          "line-height": "1.5rem",
          "font-weight": "400",
        },
        ".text-font-1-s": {
          "font-family": theme("fontFamily.playfair"),
          "font-size": "1rem",
          "line-height": "1.5rem",
          "font-weight": "400",
        },
        ".text-font-2-s": {
          "font-family": theme("fontFamily.lato"),
          "font-size": "1rem",
          "line-height": "1.5rem",
          "font-weight": "400",
        },
        ".text-font-2-xs": {
          "font-family": theme("fontFamily.lato"),
          "font-size": "0.875rem",
          "line-height": "1.25rem",
          "font-weight": "400",
        },
        ".text-font-2-xs-b": {
          "font-family": theme("fontFamily.lato"),
          "font-size": "0.875rem",
          "line-height": "1.25rem",
          "font-weight": "500",
        },
        ".text-font-2-xxs": {
          "font-family": theme("fontFamily.lato"),
          "font-size": "0.75rem", // 12px
          "line-height": "1rem", // 16px
          "font-weight": "400",
        },
      };
      addUtilities(typographyUtilities, ["responsive", "hover"]);
    },
  ],
};

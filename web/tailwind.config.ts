import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "home-bg": "url('../../public/geral/predio.jpg')",
        "home-bg-mobile": "url('../../public/geral/predioMobile.jpg')",
        // "home-line": "url('../../public/svg/line.png')",
      },
      backgroundSize: {
        "fill-width": "100%",
      },
      colors: {
        "dark-blue": "#03021C",
        "drop-gray": "#F0F0F0",
        "black-opacity": "#00000050",
        "custom-orange": "#8E641A",
        "custom-light-orange": "#E8BB6F",
        "custom-orange-btn": "#C89E19",
        "custom-blue": "#00091C",
        "blue-link": "#23238E",
        "text-blue": "#165579",
        disable: "#B6B6B6",
        invert: "#fff6e3",
      },
      fontFamily: {
        bai_jamjuree: ["Bai Jamjuree", "sans-serif"],
        raleway: ["Raleway", "sans-serif"],
        cinzel: ["Cinzel", "serif"],
        playfair: ["Playfair Display", "serif"],
        bebas_neue: ["Bebas Neue", "sans-serif"],
        noto_sans: ["Noto Sans", "sans-serif"],
        noto_sans_display: ["Noto Sans Display", "sans-serif"],
      },
      spacing: {
        half: "40rem",
        negative: "-2rem",
        "negative-large": "-5rem",
        "negative-mob": "-3rem",
        positive: "2rem",
        "12/100": "12%",
        "10/100": "10%",
      },
      boxShadow: {
        card: "0 0 10px rgba(0, 0, 0, 0.5)",
        "card-options": "0 0 6px rgba(0, 0, 0, 0.25)",
        card_btn: "0 4px 10px rgba(0, 0, 0, 0.5)",
        "to-right": "15px 5px 5px rgba(0, 0, 0, 0.25)",
        "to-bottom": "0 10px 5px rgba(0, 0, 0, 0.25)",
      },
      width: {
        "blue-tags": "10%",
        "mobile-articles": "80vw",
      },
      height: {
        line: "1px",
        "90h": "90vh",
        "50h": "50vh",
        "20h": "20vh",
        "30h": "30vh",
        "128": "32rem",
      },
      borderRadius: {
        large: "3rem",
      },
      scale: {
        "102": "1.02",
      },
    },
  },
  plugins: [],
};
export default config;

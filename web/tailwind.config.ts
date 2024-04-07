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
        about_us: "public/geral/about_us.jpg",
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
        bai_jamjuree: ["var(--font-bai_jamjuree)"],
        raleway: ["var(--font-raleway)"],
        cinzel: ["var(--font-cinzel)"],
        playfair: ["var(--font-playfair)"],
        bebas_neue: ["var(--font-bebas_neue)"],
        noto_sans: ["var(--font-noto_sans)"],
        noto_sans_display: ["var(--font-noto_sans_display)"],
      },
      spacing: {
        half: "40rem",
        negative: "-2rem",
        "negative-large": "-5rem",
        "negative-mob": "-3rem",
        positive: "2rem",
        "5neg": "5rem",
        "12/100": "12%",
        "10/100": "10%",
        "100": "30rem",
        "105": "35rem",
        "110": "40rem",
        "120": "50rem",
      },
      boxShadow: {
        card: "0 0 10px rgba(0, 0, 0, 0.5)",
        "card-options": "0 0 6px rgba(0, 0, 0, 0.25)",
        card_btn: "0 4px 10px rgba(0, 0, 0, 0.5)",
        "to-right": "15px 5px 5px rgba(0, 0, 0, 0.25)",
        "to-bottom": "0 10px 5px rgba(0, 0, 0, 0.25)",
        large: "0 0 50px rgba(0, 0, 0, 0.7)",
      },
      width: {
        "blue-tags": "10%",
        "mobile-articles": "80vw",
        "97rem": "97rem",
        "105rem": "105rem",
      },
      height: {
        line: "1px",
        "90h": "90vh",
        "50h": "50vh",
        "20h": "20vh",
        "30h": "30vh",
        "28rem": "28rem",
        "128": "32rem",
        "55/100": "55%",
        "10/100": "10%",
        "5/100": "5%",
      },
      borderRadius: {
        large: "3rem",
      },
      scale: {
        "102": "1.02",
      },
      rotate: {
        "134neg": "-134deg",
        "150": "150deg",
      },
    },
  },
  plugins: [],
};
export default config;

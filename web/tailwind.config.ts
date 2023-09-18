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
        // "home-line": "url('../../public/svg/line.png')",
      },
      colors: {
        "dark-blue": "#03021C",
        "drop-gray": "#F0F0F0",
        "black-opacity": "#00000050",
        "custom-orange": "#8E641A",
        "inverted-blue": "#fff6e3",
      },
      fontFamily: {
        bai_jamjuree: ["Bai Jamjuree", "sans-serif"],
        raleway: ["Raleway", "sans-serif"],
        cinzel: ["Cinzel", "serif"],
        playfair: ["Playfair Display", "serif"],
      },
      spacing: {
        half: "40rem",
      },
      boxShadow: {
        card: "0 0 10px rgba(0, 0, 0, 0.5)",
        card_btn: "0 4px 10px rgba(0, 0, 0, 0.5)",
      },
    },
  },
  plugins: [],
};
export default config;

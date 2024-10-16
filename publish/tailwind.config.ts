import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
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
        "primary-gray": "#676767",
      },
      fontFamily: {
        noto_sans: ["var(--font-noto_sans)"],
        noto_sans_display: ["var(--font-noto_sans_display)"],
      },
      height: {
        "50vh": "50vh",
        "70vh": "70vh",
        "80vh": "80vh",
        "90vh": "90vh",
      },
      spacing: {
        "negative-label": "-2rem",
      },
    },
  },
  plugins: [],
};
export default config;

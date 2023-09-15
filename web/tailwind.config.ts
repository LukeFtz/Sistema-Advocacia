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
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        "dark-blue": "#03021C",
        "drop-gray": "#F0F0F0",
      },
      fontFamily: {
        bai_jamjuree: ["Bai Jamjuree", "sans-serif"],
        raleway: "[sans-serif]",
      },
      spacing: {
        half: "40rem",
      },
    },
  },
  plugins: [],
};
export default config;

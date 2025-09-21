import tailwindcssAnimate from "tailwindcss-animate";
import preset from "../../tailwind.preset";

const config = {
  presets: [preset],
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "../../packages/**/*.{js,ts,jsx,tsx}",
  ],
  plugins: [tailwindcssAnimate],
};

export default config;

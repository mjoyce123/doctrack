import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // colors: {
      //   background: "var(--background)",
      //   foreground: "var(--foreground)",
      // },
      backgroundImage: {
        bannerImg: "url('/blue_bg3.jpg')",
        whiteOverlay: "linear-gradient(to top, rgba(255,255,255,0.3), rgba(255,255,255,0.1))",
      },
    },
  },
  plugins: [],
};

export default config;

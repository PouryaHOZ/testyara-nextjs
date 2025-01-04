import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        iransans: "var(--font-iransans)",
        khodkar: "var(--font-khodkar)",
        bzibar: "var(--font-bziba)",
        morvarid: "var(--font-morvarid)",

      },
    },
  },
  plugins: [],
};
export default config;

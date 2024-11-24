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
        nahid: "var(--font-nahid)",
        dirooz: "var(--font-dirooz)",
        parvaz: "var(--font-parvaz)",
        iransans: "var(--font-iransans)",

      },
    },
  },
  plugins: [],
};
export default config;

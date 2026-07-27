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
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          purple: {
            DEFAULT: "var(--brand-purple)",
            dark: "var(--brand-purple-dark)",
            light: "var(--brand-purple-light)",
            accent: "var(--brand-purple-accent)",
          },
          teal: {
            DEFAULT: "var(--brand-teal)",
            dark: "var(--brand-teal-dark)",
            light: "var(--brand-teal-light)",
            accent: "var(--brand-teal-accent)",
          },
          pink: {
            DEFAULT: "var(--brand-pink)",
            dark: "var(--brand-pink-dark)",
            light: "var(--brand-pink-light)",
          },
          orange: {
            DEFAULT: "var(--brand-orange)",
            dark: "var(--brand-orange-dark)",
            light: "var(--brand-orange-light)",
          },
        },
      },
      borderRadius: {
        '2xl': '1rem', // 16px
        '3xl': '1.5rem', // 24px
      },
    },
  },
  plugins: [],
};
export default config;

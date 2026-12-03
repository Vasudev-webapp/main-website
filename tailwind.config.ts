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
        primary: "rgb(var(--color-primary) / <alpha-value>)",
        // primary color for headings and important text
        secondary: "rgb(var(--color-secondary) / <alpha-value>)",
        // text color for paragraphs and descriptions
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        // lighter text for labels and small text
        accent: "rgb(var(--color-accent) / <alpha-value>)",
        // primary accent color for buttons and highlights
        "accent-dark": "rgb(var(--color-accent-dark) / <alpha-value>)",
        // darker shade of accent for hover states
        light: "rgb(var(--color-light) / <alpha-value>)",
        // light background color for cards and sections
        dark: "rgb(var(--color-dark) / <alpha-value>)",
        // dark background color for contrast and emphasis
      },
      fontFamily: {
        heading: ["var(--font-mona-sans)", "sans-serif"],
        // font for headings and titles
        body: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        // font for body text and paragraphs
      },
      fontSize: {
        "display": ["72px", { lineHeight: "72px", fontWeight: "600" }],
        "h2": ["48px", { lineHeight: "52px", fontWeight: "600" }],
        "h3": ["32px", { lineHeight: "38px", fontWeight: "600" }],
        "h4": ["24px", { lineHeight: "30px", fontWeight: "600" }],
        "h5": ["20px", { lineHeight: "26px", fontWeight: "600" }],
      },
      maxWidth: {
        container: "1280px",
      },
    },
  },
  plugins: [],
};
export default config;

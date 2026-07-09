import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      colors: {
        paper: {
          DEFAULT: "#FBF7F0",
          dark: "#161311",
        },
        ink: {
          DEFAULT: "#241F1C",
          light: "#F4EDE4",
        },
        rust: {
          50: "#FBF1EC",
          100: "#F4DBCC",
          200: "#E7B598",
          300: "#D98E63",
          400: "#C96A3C",
          500: "#B24E24",
          600: "#943E1B",
          700: "#733017",
          800: "#4F2110",
          900: "#2E140A",
        },
        moss: {
          50: "#F1F5EE",
          100: "#DCE7D2",
          200: "#B9CFA6",
          300: "#93B378",
          400: "#71964F",
          500: "#587A39",
          600: "#455F2C",
          700: "#344720",
          800: "#233015",
          900: "#141C0C",
        },
        cream: "#F4EDE4",
        sepia: "#8A7862",
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        "soft": "0 2px 20px -4px rgba(36, 31, 28, 0.08)",
        "card": "0 4px 24px -6px rgba(36, 31, 28, 0.12)",
        "lift": "0 12px 32px -8px rgba(36, 31, 28, 0.18)",
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: "none",
          },
        },
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
        "fade-in": "fade-in 0.4s ease-out both",
      },
    },
  },
  plugins: [],
};
export default config;

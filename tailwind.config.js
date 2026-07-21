/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        display: ['Fredoka', 'Outfit', 'sans-serif'],
        body: ['Outfit', 'sans-serif'],
        mono: ['Outfit', 'sans-serif'],
      },
      colors: {
        paper: "#FFFBEB",       /* Warm Cream */
        ink: "#2B231E",         /* Dark Warm Brown Text */
        ember: "#F59E0B",       /* Warm Amber Accent */
        peach: "#FEF9C3",       /* Soft Light Yellow */
        butter: "#FDE68A",      /* Golden Butter Yellow */
        moss: "#F59E0B",        /* Amber */
        dusk: "#FEF08A",        /* Light Yellow */
        'gold-leaf': "#FCD34D", /* Pastel Gold */
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        primary: {
          DEFAULT: "#F59E0B",
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#FEF9C3",
          foreground: "#2B231E",
        },
        muted: {
          DEFAULT: "#FFFBEB",
          foreground: "#8C7E75",
        },
        accent: {
          DEFAULT: "#F59E0B",
          foreground: "#FFFFFF",
        },
        border: "transparent",
        input: "#FEF9C3",
        ring: "#F59E0B",
      },
      borderRadius: {
        '2xs': '0.375rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
        '5xl': '3rem',
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        heading: ["Montserrat", "system-ui", "sans-serif"],
      },
      colors: {
        navy: {
          DEFAULT: "#2B6495",
          50: "#EEF5FB",
          100: "#D7E8F5",
          200: "#B2D2EC",
          600: "#22537D",
          700: "#1B4264",
          800: "#15324C",
          900: "#0F1722",
        },
        gold: {
          DEFAULT: "#B39252",
          50: "#FAF6EE",
          100: "#F2E9D5",
          200: "#E2CFA8",
          500: "#B39252",
          600: "#96783E",
          700: "#785F2F",
        },
        ink: {
          DEFAULT: "#0F1722",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "wheel-spin": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "wheel-counter-spin": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(-360deg)" },
        },
        "wheel-wobble": {
          "0%, 100%": { transform: "rotate(-6deg) translate(0px, 0px)" },
          "25%": { transform: "rotate(5deg) translate(4px, -3px)" },
          "50%": { transform: "rotate(-4deg) translate(-3px, 4px)" },
          "75%": { transform: "rotate(7deg) translate(3px, 2px)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "wheel-spin": "wheel-spin 48s linear infinite",
        "wheel-counter-spin": "wheel-counter-spin 48s linear infinite",
        "wheel-wobble": "wheel-wobble 2.2s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

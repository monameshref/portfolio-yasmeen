import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx,js,jsx}", "./index.html"],
  prefix: "",
  theme: {
    container: { center: true, padding: { DEFAULT: "1rem", sm: "1.5rem", lg: "2rem" }, screens: { "2xl": "1400px" } },
    extend: {
      fontFamily: { display: ['var(--font-display)'], body: ['var(--font-body)'] },
      colors: {
        border: "hsl(var(--border))", input: "hsl(var(--input))", ring: "hsl(var(--ring))",
        background: "hsl(var(--background))", foreground: "hsl(var(--foreground))",
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
        popover: { DEFAULT: "hsl(var(--popover))", foreground: "hsl(var(--popover-foreground))" },
        card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
        sage: { DEFAULT: "hsl(var(--sage))", light: "hsl(var(--sage-light))" },
        terracotta: { DEFAULT: "hsl(var(--terracotta))", light: "hsl(var(--terracotta-light))" },
        cream: "hsl(var(--cream))",
        "primary-ink": "hsl(var(--primary-ink))",
        "sage-ink": "hsl(var(--sage-ink))",
        "terracotta-ink": "hsl(var(--terracotta-ink))",
        "warm-brown": "hsl(var(--warm-brown))",
        amber: { DEFAULT: "hsl(var(--amber))", glow: "hsl(var(--amber-glow))" },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))", foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))", "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))", "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))", ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: { lg: "var(--radius)", md: "calc(var(--radius) - 2px)", sm: "calc(var(--radius) - 4px)" },
      keyframes: {
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
        float: {
          "0%, 100%": { transform: "translateY(0px) translateX(0px)", opacity: "0.6" },
          "25%": { transform: "translateY(-30px) translateX(15px)", opacity: "0.8" },
          "50%": { transform: "translateY(-15px) translateX(-10px)", opacity: "0.5" },
          "75%": { transform: "translateY(-40px) translateX(20px)", opacity: "0.7" },
        },
        shimmer: { "0%, 100%": { backgroundPosition: "0% center" }, "50%": { backgroundPosition: "100% center" } },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px hsl(35 90% 60% / 0.3)" },
          "50%": { boxShadow: "0 0 40px hsl(35 90% 60% / 0.6)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out", "accordion-up": "accordion-up 0.2s ease-out",
        float: "float 15s ease-in-out infinite", shimmer: "shimmer 3s ease-in-out infinite", "pulse-glow": "pulse-glow 3s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

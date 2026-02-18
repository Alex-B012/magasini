/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{html,js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#ff2c97",
        secondary: "#ff58ae",
        brand_text_color: "#34eeff",
        brand_text_light_color: "#74f3ff",
        brand_text_very_light_color: "#f4feff",
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "3rem",
        },
      },
    },
  },
  plugins: [],
};

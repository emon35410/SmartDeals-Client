/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        light: {          // ✅ Light theme customization
          "primary": "blue",
          "secondary": "teal",
          "accent": "purple",
          "neutral": "#f5f5f5",
          "base-100": "#ffffff",
          "info": "#2094f3",
          "success": "#009485",
          "warning": "#ff9900",
          "error": "#ff5724",
        }
      },
      "dark"              // ✅ Dark theme (default DaisyUI dark)
    ],
    darkTheme: "dark",
  },
}

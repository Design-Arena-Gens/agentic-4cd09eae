/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        bloq: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a"
        }
      },
      boxShadow: {
        glow: "0 0 20px rgba(59, 130, 246, 0.35), 0 0 40px rgba(59, 130, 246, 0.15)"
      },
      backgroundImage: {
        'grid': "radial-gradient(circle at 1px 1px, rgba(96,165,250,0.25) 1px, transparent 0)",
        'quantum': "linear-gradient(135deg, rgba(30,58,138,1) 0%, rgba(59,130,246,1) 50%, rgba(191,219,254,1) 100%)"
      }
    },
  },
  plugins: [],
}


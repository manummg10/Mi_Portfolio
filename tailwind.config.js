/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Permite alternar con la clase .dark gestionada en App.jsx
  theme: {
    extend: {
      colors: {
        portfolio: {
          // Modo Claro
          bg: '#fdfdfd',
          bgSecondary: '#f5f5f5',
          text: '#333333',
          textMuted: '#666666',
          
          // Modo Oscuro
          darkBg: '#1f242d',
          darkBgSecondary: '#323946',
          darkText: '#ffffff',
          darkTextMuted: '#cbd5e1',
          
          // Color de acento común (Azul eléctrico característico de tu marca)
          accent: '#00eeff',
          accentHover: '#00ccdd',
        }
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-15px)' },
        }
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
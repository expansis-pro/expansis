/** @type {import('tailwindcss').Config} */
// Paleta y tipografía según la Guía de marca Expansis Pro (dic 2026).
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Tintas de marca
        cobre: '#D96B27',       // Cobre cálido: botones, subrayado, pestaña activa, isotipo
        grafito: '#2D2D2D',     // Grafito: texto sobre fondos claros
        fondo: '#111317',       // Fondo oscuro del sitio
        linea: '#5A5D63',       // Bordes secundarios (solo decorativo)
        // Alias heredados: se mantienen los nombres para no tocar cada componente
        primario: '#D96B27',
        secundario: '#D96B27',
        deepBlue: '#111317',
        ghostWhite: '#FAF9F7',
        gris: '#A9AAB0',
        // El blanco de la marca es #FAF9F7, nunca #FFFFFF
        white: '#FAF9F7',
        zinc: { 400: '#A9AAB0' }, // Párrafos sobre fondo oscuro
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'var(--font-inter)', 'Inter', '"Segoe UI"', 'Arial', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', '"JetBrains Mono"', '"Courier New"', 'monospace'],
      },
    },
  },
  plugins: [],
}

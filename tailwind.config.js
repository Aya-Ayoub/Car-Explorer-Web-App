/** @type {import('tailwindcss').Config} */
const forms = require('@tailwindcss/forms');

module.exports = {
  content: [
    "./**/*.html",
    "./src/js/**/*.js",
    "./pages/**/*.html",
  ],
  plugins: [forms],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: 'var(--brand)',
          contrast: 'var(--brand-contrast)',
          muted: 'var(--brand-muted)',
          accent: 'var(--brand-accent)'
        },
        page: {
          bg: 'var(--page-bg)',
          surface: 'var(--surface)',
          text: 'var(--text)',
          subtext: 'var(--subtext)'
        }
      },
      boxShadow: {
        'soft': '0 6px 18px rgba(0,0,0,0.08)'
      }
    }
  }
}

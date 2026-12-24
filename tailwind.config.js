// css/tailwind.css is built from this file. If you add new Tailwind classes to a page, rebuild it:
//   npx tailwindcss@3 -c tailwind.config.js -o css/tailwind.css --minify
module.exports = {
  content: ['./*.html', './js/*.js'],
  theme: {
    extend: {
      colors: {
        alabaster: '#FFFFFF',
        travertine: '#EEECE7',
        charcoal: '#17203A',
        stonegrey: '#4F5668',
        bronze: '#2A73A8',
        bronzeDark: '#34498A',
        tektonTeal: '#34498A'
      },
      fontFamily: {
        serif: ['"Marcellus"', 'Georgia', 'serif'],
        sans: ['"Hanken Grotesk"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif']
      }
    }
  }
};

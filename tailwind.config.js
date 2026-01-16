/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",      // все ваши React‑файлы
    "./electron/**/*.{js,cjs}" // если хотим утилити‑классы и в preload‑скриптах (можно убрать)
  ],
  theme: { extend: {} },
  plugins: [],
};

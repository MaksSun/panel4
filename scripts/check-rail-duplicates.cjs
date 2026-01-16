// scripts/check-rail-duplicates.cjs
// Запуск: node scripts/check-rail-duplicates.cjs

const fs   = require("fs");
const path = require("path");

// Пути к файлам
const IN_JSON  = path.resolve(__dirname, "../public/data/railways.json");
const OUT_JSON = path.resolve(__dirname, "../public/data/railways_dedup.json");

// Читаем GeoJSON
const geo = JSON.parse(fs.readFileSync(IN_JSON, "utf-8"));
if (!geo.features || geo.features.length === 0) {
  console.error("❌ railways.json не содержит features");
  process.exit(1);
}

// Предполагаем, что первая фича — наша полилиния
const coords = geo.features[0].geometry.coordinates;

// Ищем дубли
const seen  = new Set();
const dupes = [];

for (const pt of coords) {
  const key = pt.join(",");
  if (seen.has(key)) {
    dupes.push(pt);
  } else {
    seen.add(key);
  }
}

console.log("Всего точек:", coords.length);
console.log("Уникальных точек:", seen.size);
console.log("Дублированных точек:", dupes.length);

// Если нужно — запишем GeoJSON уже без дублей:
const uniqueCoords = Array.from(seen).map(s =>
  s.split(",").map(Number)
);
geo.features[0].geometry.coordinates = uniqueCoords;
fs.writeFileSync(OUT_JSON, JSON.stringify(geo, null, 2), "utf-8");
console.log("✔ Записан файл без дублей:", OUT_JSON);

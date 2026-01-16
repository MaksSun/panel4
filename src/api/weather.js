// src/api/weather.js
// Бесплатный API: https://open-meteo.com/

export async function getWeather(lat = 56.02763094327044, lon = 92.74938593016401) {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,weather_code&timezone=auto`;

    const res = await fetch(url);
    if (!res.ok) throw new Error(`Ошибка HTTP: ${res.status}`);

    const data = await res.json();

    if (!data.current) throw new Error("Нет данных погоды");

    const temp = data.current.temperature_2m;
    const wind = data.current.wind_speed_10m;
    const code = data.current.weather_code;

    // Простейший словарь для WMO кодов
    const weatherMap = {
      0: "Ясно ☀",
      1: "Преимущественно ясно 🌤",
      2: "Переменная облачность ⛅",
      3: "Пасмурно ☁",
      45: "Туман 🌫",
      48: "Туман с изморозью 🌫",
      51: "Лёгкая морось 🌦",
      61: "Небольшой дождь 🌧",
      71: "Небольшой снег 🌨",
      95: "Гроза ⛈"
    };

    return {
      temp,
      wind,
      desc: weatherMap[code] || "Погода неизвестна",
      updated: new Date().toLocaleTimeString("ru-RU", { hour: '2-digit', minute: '2-digit' })
    };
  } catch (err) {
    console.error("[getWeather] Ошибка:", err);
    return null;
  }
}

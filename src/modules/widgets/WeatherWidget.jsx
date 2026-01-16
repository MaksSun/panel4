/* ========= src/modules/widgets/WeatherWidget.jsx ========= */
import React, { useState, useEffect, useRef } from 'react';
import { getWeather } from '../../api/weather';
import { useLocalization } from '../../localization';

export const WeatherWidget = ({ onOpenAir }) => {
  const [weather, setWeather] = useState(null);
  const intervalRef = useRef(null);
  const { t } = useLocalization();

  useEffect(() => {
    async function loadWeather() {
      const data = await getWeather();
      setWeather(data);
    }

    // Загружаем сразу
    loadWeather();

    // Считаем, сколько миллисекунд до начала следующей минуты
    const now = new Date();
    const msUntilNextMinute = (60 - now.getSeconds()) * 1000;

    // Первый запуск точно в начале минуты
    const startTimer = setTimeout(() => {
      loadWeather();
      // Дальше — каждые 60 секунд
      intervalRef.current = setInterval(loadWeather, 60 * 1000);
    }, msUntilNextMinute);

    return () => {
      clearTimeout(startTimer);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  if (!weather) {
    return <div className="text-sm">{t('widgets.loadingWeather')}</div>;
  }

  return (
    <div className="flex flex-col items-center">
      <div className="text-4xl mb-1">{weather.icon || "⛅"}</div>
      <div className="text-sm">{weather.temp} °C, ветер {weather.wind} м/с</div>
      <div className="text-xs italic">{weather.desc}</div>
      <div className="text-xs opacity-70 mt-1">Обновлено: {weather.updated}</div>

      {/* Кнопка открытия модалки качества воздуха */}
      <button
        onClick={onOpenAir}
        className="mt-2 px-3 py-1 bg-button-gradient hover:bg-military-olive text-text-primary text-xs rounded shadow-military-sm transition-all duration-200"
      >
        {t('widgets.weatherButton')}
      </button>
    </div>
  );
};


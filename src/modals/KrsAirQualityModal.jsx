import React, { useEffect, useRef, useState } from "react";
import { useOutside } from "../hooks/useOutside";

// Координаты районов Красноярска (приблизительные)
const LOCATIONS = [
    { name: "Центральный район", coords: [56.04123626620867, 92.8719863565279] },
    { name: "Советский район", coords: [56.068354934817755, 92.97048830649925] },
    { name: "Железнодорожный район", coords: [56.02094541416463, 92.82754915571209] },
    { name: "Ленинский район", coords: [56.02252830118847, 93.02181717518053] },
    { name: "Свердловский район", coords: [55.96030870396335, 92.85552174187846] },
    { name: "Кировский район", coords: [55.99049312248073, 92.9433634683328] },
    { name: "Октябрьский район", coords: [56.01899113136754, 92.75591228646167] },
    { name: "Лицей №1", coords: [56.02763094327044, 92.74938593016401] },
];

// Заглушка API — заменим на реальное обращение к API погоды и качества воздуха
async function getAirQualityAndWeather(lat, lon) {
    // Пример: Open-Meteo или IQAir API
    // Тут пока случайные данные для примера
    return {
        aqi: Math.floor(Math.random() * 200), // Air Quality Index
        temp: (Math.random() * 15 + 5).toFixed(1),
        desc: ["Солнечно", "Облачно", "Дождь"][Math.floor(Math.random() * 3)],
        wind: (Math.random() * 5).toFixed(1)
    };
}

export function KrsAirQualityModal({ onClose }) {
    const wrapRef = useRef(null);
    const mapDiv = useRef(null);
    const mapRef = useRef(null);
    const [data, setData] = useState([]);

    useEffect(() => {
        async function loadData() {
            const results = [];
            for (const loc of LOCATIONS) {
                const info = await getAirQualityAndWeather(loc.coords[0], loc.coords[1]);
                results.push({ ...loc, ...info });
            }
            setData(results);
        }
        loadData();
    }, []);

    useEffect(() => {
        if (!mapDiv.current || data.length === 0) return;

        window.ymaps.ready(() => {
            const ym = window.ymaps;
            if (mapRef.current) {
                mapRef.current.destroy();
                mapRef.current = null;
            }

            const map = new ym.Map(mapDiv.current, {
                center: [56.011, 92.852],
                zoom: 11,
                type: "yandex#map",
                controls: ["zoomControl"],
            });

            mapRef.current = map;

            // Цвет маркера в зависимости от AQI
            const getColor = (aqi) => {
                if (aqi <= 50) return "#00e400"; // Зеленый
                if (aqi <= 100) return "#ffff00"; // Жёлтый
                if (aqi <= 150) return "#ff7e00"; // Оранжевый
                return "#ff0000"; // Красный
            };

            data.forEach((point) => {
                const pm = new ym.Placemark(
                    point.coords,
                    {
                        iconCaption: `${point.name}`,
                        balloonContent: `
              <b>${point.name}</b><br/>
              Температура: ${point.temp}°C<br/>
              Погода: ${point.desc}<br/>
              Ветер: ${point.wind} м/с<br/>
              AQI: ${point.aqi}
            `
                    },
                    {
                        preset: "islands#circleIcon",
                        iconColor: getColor(point.aqi),
                    }
                );
                map.geoObjects.add(pm);
            });
        });

        return () => {
            if (mapRef.current) {
                mapRef.current.destroy();
                mapRef.current = null;
            }
        };
    }, [data]);

    useOutside(true, wrapRef, onClose);

    return (
        <div
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center"
            onMouseDown={onClose}
        >
            <div
                ref={wrapRef}
                onMouseDown={(e) => e.stopPropagation()}
                className="relative bg-white rounded-xl w-[92vw] max-w-5xl h-[92vh] overflow-hidden shadow-xl"
            >
                <button
                    onClick={onClose}
                    className="absolute top-3 right-4 z-30 text-3xl font-bold text-gray-800"
                >
                    ×
                </button>
                <div className="absolute top-3 left-4 z-30 bg-white/90 px-4 py-2 rounded shadow-md font-semibold">
                    Качество воздуха и погода по районам
                </div>
                <div ref={mapDiv} className="w-full h-full" />
            </div>
        </div>
    );
}

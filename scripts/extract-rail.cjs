// src/modals/KrsRailModal.jsx
import React, { useEffect, useRef, useState } from "react";
import { useOutside } from "../hooks/useOutside";
import { loadKrasRail } from "../utils/loadKrasRail";

export function KrsRailModal({ onClose }) {
  const wrapRef    = useRef(null);
  const mapDiv     = useRef(null);
  const mapRef     = useRef(null);
  const [segments, setSegments] = useState([]);

  // 1) Загружаем сегменты при монтировании
  useEffect(() => {
    loadKrasRail().then(({ segments }) => setSegments(segments));
  }, []);

  // 2) Когда segments готовы — инициализируем / пересоздаём карту
  useEffect(() => {
    if (!mapDiv.current || segments.length === 0) return;

    // Ждём загрузки Яндекс.API
    window.ymaps.ready(() => {
      // Удаляем старую карту, если она есть
      if (mapRef.current) {
        mapRef.current.destroy();
        mapRef.current = null;
      }
      // Чистим контейнер на всякий случай
      mapDiv.current.innerHTML = "";

      // Создаём карту
      const map = new window.ymaps.Map(mapDiv.current, {
        center: segments[0][0],
        zoom: 8,
        type: "yandex#satellite",
        controls: ["zoomControl"],
      });
      mapRef.current = map;

      const lineOpts = {
        strokeColor: "#ff9100",
        strokeWidth: 4,
        strokeOpacity: 0.8,
      };
      const bounds = [];

      // Рисуем каждый сегмент
      segments.forEach((path) => {
        const poly = new window.ymaps.Polyline([path], {}, lineOpts);
        map.geoObjects.add(poly);
        const b = poly.geometry.getBounds();
        if (b) bounds.push(b);
      });

      // Подгоняем вид под все сегменты
      if (bounds.length) {
        const merged = bounds.reduce(
          ([min1, max1], [min2, max2]) => [
            [Math.min(min1[0], min2[0]), Math.min(min1[1], min2[1])],
            [Math.max(max1[0], max2[0]), Math.max(max1[1], max2[1])],
          ]
        );
        map.setBounds(merged, { checkZoomRange: true, zoomMargin: 20 });
      }
    });

    // на размонтировании — уничтожаем карту
    return () => {
      if (mapRef.current) {
        mapRef.current.destroy();
        mapRef.current = null;
      }
    };
  }, [segments]);

  // 3) Закрытие по клику вне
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
        {/* Кнопка „×” */}
        <button
          onClick={onClose}
          className="absolute top-3 right-4 z-30 text-3xl font-bold text-gray-800"
        >
          ×
        </button>
        {/* Контейнер для карты */}
        <div ref={mapDiv} className="w-full h-full" />
      </div>
    </div>
  );
}

/* ========= src/DesktopMockup.jsx ========= */
import React, { useState, useEffect, useRef } from "react";
import { getDict } from "./i18n";

import { ContactsModal } from "./modals/ContactsModal";

import { SidebarCard } from "./components/SidebarCard";
import { ContactsCard } from "./components/ContactsCard";
import { getWeather } from "./api/weather";
import { WeatherSummary } from "./components/WeatherSummary";
import { KrsAirQualityModal } from "./modals/KrsAirQualityModal";

import StartPageInteractive from "./StartPage"; // ← медальки (как раньше)

/* -------- мини-виджеты -------- */
function DateTimeCard({ locale = "ru-RU" }) {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const opt = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
  return (
    <>
      <div className="text-xl font-semibold text-center leading-none">{now.toLocaleTimeString()}</div>
      <div className="text-sm mt-1 text-center">{now.toLocaleDateString(locale, opt)}</div>
    </>
  );
}

const WeatherBlock = ({ onOpenAir, i18n }) => {
  const [weather, setWeather] = useState(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    async function loadWeather() {
      const data = await getWeather();
      setWeather(data);
    }
    loadWeather();
    const now = new Date();
    const ms = (60 - now.getSeconds()) * 1000;
    const t = setTimeout(() => {
      loadWeather();
      intervalRef.current = setInterval(loadWeather, 60_000);
    }, ms);
    return () => { clearTimeout(t); if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  if (!weather) return <div className="text-sm">{i18n.loading}</div>;

  return (
    <WeatherSummary
      weather={weather}
      onOpenAir={onOpenAir}
      i18n={{
        airBtn: i18n.airBtn,
        updatedLabel: i18n.updatedLabel,
        windLabel: i18n.windLabel,
        tempUnit: i18n.tempUnit,
        windUnit: i18n.windUnit,
      }}
    />
  );
};

/* -------- основной компонент -------- */
export default function DesktopMockup() {
  // язык
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem("lang") || "ru"; } catch { return "ru"; }
  });
  useEffect(() => {
    try { localStorage.setItem("lang", lang); } catch { }
  }, [lang]);

  const TXT = getDict(lang);
  const [showAir, setShowAir] = useState(false);
  const [showContacts, setShowContacts] = useState(false);

  const sidebar = (
    <aside className="flex flex-col h-full space-y-4 p-4 bg-white shadow-2xl">
      <SidebarCard title={TXT.common.date}>
        <DateTimeCard locale={lang === "en" ? "en-US" : "ru-RU"} />
      </SidebarCard>

      <SidebarCard
        title={TXT.common.weather}
        className="flex-1 flex flex-col items-center justify-center overflow-y-auto"
      >
        <WeatherBlock
          onOpenAir={() => setShowAir(true)}
          i18n={{
            loading: TXT.common.loading_weather,
            airBtn: TXT.common.weather_air_btn,
            updatedLabel: TXT.common.updated_label,
            windLabel: TXT.common.wind_label,
            tempUnit: TXT.common.temp_unit,
            windUnit: TXT.common.wind_unit,
          }}
        />
      </SidebarCard>

      <ContactsCard
        onClick={() => setShowContacts(true)}
        i18n={{
          title: TXT.common.contacts_title,
          name: TXT.common.school_name,
          alt: TXT.common.school_alt,
        }}
      />
    </aside>
  );

  return (
    <div className="h-screen overflow-hidden bg-gray-50">
      <div className="grid grid-cols-[190px_1fr] h-full">
        {sidebar}
        {/* Центральная часть: медальки со скроллом */}
        <main className="p-4 h-full overflow-auto">
          <StartPageInteractive />
        </main>
      </div>

      {showContacts && (<ContactsModal onClose={() => setShowContacts(false)} i18n={TXT.contacts_modal} />)}
      {showAir && <KrsAirQualityModal onClose={() => setShowAir(false)} />}
    </div>
  );
}

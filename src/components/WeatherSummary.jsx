// src/components/WeatherSummary.jsx
export function WeatherSummary({ weather, onOpenAir, i18n, className = "" }) {
    if (!weather) return null;
    return (
        <div className={`flex flex-col items-center ${className}`}>
            <div className="text-4xl mb-1">{weather.icon || "⛅"}</div>
            <div className="text-sm">
                {weather.temp} {i18n.tempUnit}, {i18n.windLabel} {weather.wind} {i18n.windUnit}
            </div>
            <div className="text-xs italic">{weather.desc}</div>
            <div className="text-xs opacity-70 mt-1">
                {i18n.updatedLabel}: {weather.updated}
            </div>
            <button
                onClick={onOpenAir}
                className="mt-2 px-3 py-1 bg-green-600 hover:bg-green-700 text-white text-xs rounded shadow"
            >
                {i18n.airBtn}
            </button>
        </div>
    );
}

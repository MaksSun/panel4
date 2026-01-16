// MemorialCalendar2025.jsx
// Светлая сезонная палитра + крупные превью и лайтбокс
// Данные: ./memorial_dates_2025.json (как раньше)

import React, { useMemo, useState, useEffect } from "react";
import dataFile from "./memorial_dates_2025.json";

const MONTHS = [
  "январь", "февраль", "март", "апрель", "май", "июнь",
  "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь"
];
const WEEKDAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

function cx(...a) { return a.filter(Boolean).join(" "); }

function buildMonthMatrix(year, monthIndex) {
  const first = new Date(year, monthIndex, 1);
  const start = (first.getDay() + 6) % 7; // Пн=0
  const days = new Date(year, monthIndex + 1, 0).getDate();
  const cells = Array(42).fill(null);
  for (let d = 1; d <= days; d++) cells[start + d - 1] = d;
  return Array.from({ length: 6 }, (_, r) => cells.slice(r * 7, r * 7 + 7));
}

// ----- Сезонная тема -----
function getSeason(monthIndex) {
  // зима: дек-янв-фев; весна: мар-апр-май; лето: июн-июл-авг; осень: сен-окт-ноя
  if ([11, 0, 1].includes(monthIndex)) return "winter";
  if ([2, 3, 4].includes(monthIndex)) return "spring";
  if ([5, 6, 7].includes(monthIndex)) return "summer";
  return "autumn";
}

function getTheme(monthIndex) {
  const t = {
    winter: {
      card: "from-sky-100 via-white to-indigo-50",
      header: "from-white to-sky-50",
      ring: "ring-sky-200",
      badge: "bg-sky-100 text-sky-700",
    },
    spring: {
      card: "from-emerald-100 via-white to-lime-50",
      header: "from-white to-emerald-50",
      ring: "ring-emerald-200",
      badge: "bg-emerald-100 text-emerald-700",
    },
    summer: {
      card: "from-amber-100 via-white to-yellow-50",
      header: "from-white to-amber-50",
      ring: "ring-amber-200",
      badge: "bg-amber-100 text-amber-800",
    },
    autumn: {
      card: "from-orange-100 via-white to-stone-50",
      header: "from-white to-orange-50",
      ring: "ring-orange-200",
      badge: "bg-orange-100 text-orange-800",
    },
  };
  return t[getSeason(monthIndex ?? 0)];
}

// ----- UI -----
function Modal({ open, onClose, children, className = "" }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100]">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onMouseDown={onClose} />
      <div className="relative z-10 flex min-h-full items-center justify-center p-4">
        <div
          className={cx(
            "w-full max-w-5xl rounded-2xl bg-white text-slate-900 shadow-2xl ring-1 ring-black/5 overflow-hidden",
            className
          )}
          onMouseDown={e => e.stopPropagation()}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

function Dot({ on }) { return <span className={cx("ml-1 inline-block h-1.5 w-1.5 rounded-full align-middle", on ? "bg-amber-500" : "bg-transparent")} />; }

function ImageGrid({ images = [], onSelect }) {
  if (!images.length) return null;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-4">
      {images.map((src, i) => (
        <div
          key={i}
          className="relative aspect-[4/3] overflow-hidden rounded-xl ring-1 ring-slate-200 bg-slate-100 cursor-zoom-in"
          onClick={() => onSelect?.(i)}
        >
          <img src={src} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
        </div>
      ))}
    </div>
  );
}

function ImageLightbox({ open, onClose, images = [], startIndex = 0 }) {
  const [idx, setIdx] = useState(startIndex);
  const count = images.length;

  useEffect(() => { if (open) setIdx(startIndex); }, [open, startIndex]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") setIdx((v) => (v - 1 + count) % count);
      if (e.key === "ArrowRight") setIdx((v) => (v + 1) % count);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, count, onClose]);

  if (!open || !count) return null;
  return (
    <Modal open={open} onClose={onClose} className="max-w-[95vw] md:max-w-[90vw] bg-black text-white">
      <div className="relative">
        <img
          src={images[idx]}
          alt=""
          className="mx-auto max-h-[80vh] md:max-h-[85vh] max-w-[90vw] object-contain select-none"
          draggable="false"
        />
        {count > 1 && (
          <>
            <button
              onClick={() => setIdx((v) => (v - 1 + count) % count)}
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 hover:bg-white/20 p-3 backdrop-blur"
              aria-label="Предыдущее фото"
            >
              ‹
            </button>
            <button
              onClick={() => setIdx((v) => (v + 1) % count)}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 hover:bg-white/20 p-3 backdrop-blur"
              aria-label="Следующее фото"
            >
              ›
            </button>
          </>
        )}
        <button
          onClick={onClose}
          className="absolute right-2 top-2 text-2xl leading-none opacity-80 hover:opacity-100"
          aria-label="Закрыть"
        >
          ×
        </button>
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs opacity-80">
          {idx + 1}/{count}
        </div>
      </div>
    </Modal>
  );
}

function MonthCard({ name, monthIndex, onOpen, hasContent }) {
  const label = name.charAt(0).toUpperCase() + name.slice(1);
  const theme = getTheme(monthIndex);
  return (
    <button
      onClick={() => onOpen(monthIndex)}
      className={cx(
        "group relative rounded-2xl border bg-gradient-to-b text-left",
        theme.card,
        "p-5 hover:shadow-xl hover:scale-[1.01] transition",
        "ring-1", theme.ring
      )}
      aria-label={`Открыть месяц ${label}`}
    >
      <div className="flex items-baseline justify-between">
        <h3 className="text-xl font-semibold text-slate-900">{label}</h3>
        {hasContent && <span className={cx("text-xs px-2 py-1 rounded", theme.badge)}>есть записи</span>}
      </div>

      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[11px] text-slate-600">
        {WEEKDAYS.map(w => <div key={w} className="py-1">{w}</div>)}
        {buildMonthMatrix(2025, monthIndex).flat().map((d, i) => (
          <div key={i} className={cx("h-6 grid place-items-center rounded", d ? "bg-slate-900/5 text-slate-900" : "bg-transparent")}>
            {d || ""}
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-black/5 shadow-[inset_0_1px_0_rgba(255,255,255,.4)]" />
    </button>
  );
}

function MonthModal({ open, onClose, monthIndex, dataForMonth, onOpenDay }) {
  const name = MONTHS[monthIndex] || MONTHS[0];
  const label = name.charAt(0).toUpperCase() + name.slice(1);
  const matrix = useMemo(() => buildMonthMatrix(2025, monthIndex || 0), [monthIndex]);
  const theme = getTheme(monthIndex);

  return (
    <Modal open={open} onClose={onClose}>
      <div className={cx("flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-gradient-to-b", theme.header)}>
        <h2 className="text-2xl font-bold text-slate-900">{label} 2025</h2>
        <button onClick={onClose} className="text-3xl leading-none text-slate-500 hover:text-slate-900">×</button>
      </div>

      <div className="px-6 py-5">
        <div className="grid grid-cols-7 gap-2 text-center mb-2 text-[12px] text-slate-500">
          {WEEKDAYS.map(w => <div key={w} className="py-1">{w}</div>)}
        </div>
        <div className="grid grid-cols-7 gap-2">
          {matrix.flat().map((d, i) => {
            const key = String(d || "").padStart(2, "0");
            const item = d ? dataForMonth?.[key] : null;
            const has = !!item && (
              (item.title && item.title.trim().length) ||
              (item.description && item.description.trim().length) ||
              (Array.isArray(item.events) && item.events.length) ||
              (Array.isArray(item.cinemaTheatreCircus) && item.cinemaTheatreCircus.length) ||
              (Array.isArray(item.images) && item.images.length)
            );
            return (
              <button
                key={i}
                disabled={!d}
                onClick={() => d && onOpenDay(d)}
                className={cx(
                  "h-20 rounded-xl ring-1 ring-slate-200 bg-white hover:bg-slate-50 shadow-sm disabled:opacity-0 disabled:pointer-events-none",
                  "grid place-items-center relative group"
                )}
              >
                <div className="text-lg font-semibold text-slate-900">{d}<Dot on={has} /></div>
                <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-black/5 group-hover:ring-slate-300" />
              </button>
            );
          })}
        </div>
      </div>
    </Modal>
  );
}

function DayModal({ open, onClose, dateKey, payload, monthIndex }) {
  const d = payload || { title: "", description: "", events: [], cinemaTheatreCircus: [], images: [] };
  const [tab, setTab] = useState("desc");
  const [lbOpen, setLbOpen] = useState(false);
  const [lbIndex, setLbIndex] = useState(0);
  const theme = getTheme(monthIndex ?? 0);

  return (
    <Modal open={open} onClose={onClose} className="max-w-4xl">
      <div className={cx("flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-gradient-to-b", theme.header)}>
        <div>
          <h3 className="text-xl font-bold text-slate-900">{d.title?.trim()?.length ? d.title : dateKey}</h3>
          {d.title?.trim()?.length ? <p className="text-slate-600 text-sm">{dateKey}</p> : null}
        </div>
        <button onClick={onClose} className="text-3xl leading-none text-slate-500 hover:text-slate-900">×</button>
      </div>

      <div className="px-6 pt-4">
        <div className="flex gap-2 pb-3">
          <button onClick={() => setTab("desc")} className={cx("px-3 py-1.5 rounded-lg text-sm", tab === "desc" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200")}>Описание</button>
          <button onClick={() => setTab("events")} className={cx("px-3 py-1.5 rounded-lg text-sm", tab === "events" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200")}>События</button>
          <button onClick={() => setTab("ctc")} className={cx("px-3 py-1.5 rounded-lg text-sm", tab === "ctc" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200")}>В кино, театре и цирке</button>
          <button onClick={() => setTab("photos")} className={cx("px-3 py-1.5 rounded-lg text-sm", tab === "photos" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200")}>Фото</button>
        </div>
      </div>

      <div className="px-6 pb-6 max-h-[70vh] overflow-y-auto">
        {tab === "desc" && (
          <div className="space-y-4">
            {d.description?.trim()?.length ? (
              <p className="text-slate-800 leading-relaxed whitespace-pre-line">{d.description}</p>
            ) : <p className="text-slate-400 text-sm">Нет описания.</p>}
            <ImageGrid
              images={Array.isArray(d.images) ? d.images : []}
              onSelect={(i) => { setLbIndex(i); setLbOpen(true); }}
            />
          </div>
        )}

        {tab === "events" && (
          <div className="space-y-3">
            {Array.isArray(d.events) && d.events.length ? (
              <ul className="space-y-2">
                {d.events.map((e, i) => (
                  <li key={i} className="rounded-lg border border-slate-200 p-3 bg-white/60">
                    <div className="text-sm text-slate-600">{e.year ? `${e.year}` : ""}</div>
                    <div className="font-medium text-slate-900">{e.title || "Событие"}</div>
                    {e.text && <div className="text-slate-700">{e.text}</div>}
                  </li>
                ))}
              </ul>
            ) : <p className="text-slate-400 text-sm">Нет событий.</p>}
          </div>
        )}

        {tab === "ctc" && (
          <div className="space-y-3">
            {Array.isArray(d.cinemaTheatreCircus) && d.cinemaTheatreCircus.length ? (
              <ul className="list-disc pl-5 space-y-1">
                {d.cinemaTheatreCircus.map((item, i) => <li key={i} className="text-slate-800">{item}</li>)}
              </ul>
            ) : <p className="text-slate-400 text-sm">Нет записей.</p>}
          </div>
        )}

        {tab === "photos" && (
          <div className="space-y-3">
            <ImageGrid
              images={Array.isArray(d.images) ? d.images : []}
              onSelect={(i) => { setLbIndex(i); setLbOpen(true); }}
            />
            {!d.images?.length && <p className="text-slate-400 text-sm">Нет фотографий.</p>}
          </div>
        )}
      </div>

      <ImageLightbox
        open={lbOpen}
        onClose={() => setLbOpen(false)}
        images={Array.isArray(d.images) ? d.images : []}
        startIndex={lbIndex}
      />
    </Modal>
  );
}

export default function MemorialCalendar2025({ data = dataFile }) {
  const byMonth = data?.months || {};

  const monthsWithContent = useMemo(() => {
    const m = new Map();
    MONTHS.forEach((name, idx) => {
      const days = byMonth[name] || {};
      const has = Object.values(days).some(d =>
        (d?.title && d.title.trim().length) ||
        (d?.description && d.description.trim().length) ||
        (Array.isArray(d?.events) && d.events.length) ||
        (Array.isArray(d?.cinemaTheatreCircus) && d.cinemaTheatreCircus.length) ||
        (Array.isArray(d?.images) && d.images.length)
      );
      m.set(idx, has);
    });
    return m;
  }, [byMonth]);

  const [openedMonth, setOpenedMonth] = useState(null);
  const [openedDay, setOpenedDay] = useState(null);

  const currentMonthName = openedMonth != null ? MONTHS[openedMonth] : null;
  const dayKey = (openedMonth != null && openedDay != null)
    ? `${2025}-${String(openedMonth + 1).padStart(2, "0")}-${String(openedDay).padStart(2, "0")}`
    : "";
  const dayPayload = (openedMonth != null && openedDay != null)
    ? (byMonth[currentMonthName]?.[String(openedDay).padStart(2, "0")] || null)
    : null;

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-emerald-50 via-sky-50 to-amber-50 text-slate-900">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <header className="mb-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Календарь памятных дат — 2025</h1>
          <p className="mt-2 text-slate-600 max-w-2xl mx-auto">Выберите месяц, затем день.</p>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {MONTHS.map((name, idx) => (
            <MonthCard
              key={name}
              name={name}
              monthIndex={idx}
              onOpen={(i) => { setOpenedMonth(i); setOpenedDay(null); }}
              hasContent={monthsWithContent.get(idx)}
            />
          ))}
        </section>
      </div>

      <MonthModal
        open={openedMonth != null}
        onClose={() => setOpenedMonth(null)}
        monthIndex={openedMonth ?? 0}
        dataForMonth={openedMonth != null ? byMonth[MONTHS[openedMonth]] : {}}
        onOpenDay={(d) => setOpenedDay(d)}
      />

      <DayModal
        open={openedDay != null}
        onClose={() => setOpenedDay(null)}
        dateKey={dayKey}
        payload={dayPayload}
        monthIndex={openedMonth ?? 0}
      />
    </div>
  );
}

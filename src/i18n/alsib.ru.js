// ========= src/i18n/alsib.ru.js =========
const ALSIB_RU = {
    icon: "/icons/plane.svg",
    buttons: { start: "Тур по трассе", stop: "Остановить тур", close_aria: "Закрыть" },
    hint: "Кликните по маркеру или запустите тур",
    photosTitle: "Фотографии",
    gallery: { width: 260, height: 180, btnSize: 36, iconSize: 18 },
    points: [
        {
            id: "fairbanks",
            name: "Fairbanks (США, Аляска)",
            lat: 64.8378, lon: -147.7164,
            desc: `<h3 class="font-semibold text-lg mb-2">Fairbanks</h3>
             <p>Начальная точка маршрута в США. Здесь американская сторона передавала самолёты по ленд-лизу.</p>`,
            photos: []
        },
        {
            id: "nome",
            name: "Nome (США, Аляска)",
            lat: 64.5011, lon: -165.4064,
            desc: `<h3 class="font-semibold text-lg mb-2">Nome</h3>
             <p>Последний американский пункт перед перелётом через Берингов пролив.</p>`,
            photos: []
        },
        {
            id: "uelkal",
            name: "Уэлькаль",
            lat: 66.16, lon: -179.35,
            desc: `<h3 class="font-semibold text-lg mb-2">Уэлькаль</h3>
             <p>Первая советская точка приёма самолётов, передача советским экипажам.</p>`,
            photos: []
        },
        {
            id: "markovo",
            name: "Марково",
            lat: 64.6667, lon: 170.4167,
            desc: `<h3 class="font-semibold text-lg mb-2">Марково</h3>
             <p>Промежуточная площадка для дозаправки и обслуживания.</p>`,
            photos: []
        },
        {
            id: "seymchan",
            name: "Сеймчан",
            lat: 62.9333, lon: 152.3833,
            desc: `<h3 class="font-semibold text-lg mb-2">Сеймчан</h3>
             <p>Важный перевалочный пункт дальневосточного участка.</p>`,
            photos: []
        },
        {
            id: "yakutsk",
            name: "Якутск",
            lat: 62.0339, lon: 129.7331,
            desc: `<h3 class="font-semibold text-lg mb-2">Якутск</h3>
             <p>Крупный узловой аэродром приёма и подготовки к перегону на запад.</p>`,
            photos: []
        },
        {
            id: "kirensk",
            name: "Киренск",
            lat: 57.7833, lon: 108.1,
            desc: `<h3 class="font-semibold text-lg mb-2">Киренск</h3>
             <p>Техническая и дозаправочная точка на пути к Красноярску.</p>`,
            photos: []
        },
        {
            id: "kras",
            name: "Красноярск",
            lat: 56.0106, lon: 92.8526,
            desc: `<h3 class="font-semibold text-lg mb-2">Красноярск</h3>
             <p>Конечная точка советского участка АЛСИБа, приёмка и распределение машин на фронты.</p>`,
            photos: [
                // "/media/alsib/kras/1.jpg"
            ]
        }
    ]
};

export default ALSIB_RU;

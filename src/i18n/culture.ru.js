// ========= src/i18n/culture.ru.js =========
const CULTURE_RU = {
    icon: "/icons/culture.svg",
    buttons: { start: "Тур по объектам", stop: "Остановить тур", close_aria: "Закрыть" },
    hint: "Кликните по маркеру или запустите тур",
    photosTitle: "Фотографии",
    gallery: { width: 260, height: 180, btnSize: 36, iconSize: 18 },
    objects: [
        {
            id: "kmuseum",
            name: "Красноярский краеведческий музей",
            lat: 56.00748522867209, lon: 92.87271875985002,
            desc: `<h3 class="font-semibold text-lg mb-2">Красноярский краеведческий музей</h3>
             <p>Действовал в годы войны, участвовал в культурной жизни эвакуированных жителей.</p>`,
            photos: []
        },
        {
            id: "pushkin-theatre",
            name: "Театр имени Пушкина",
            lat: 56.01173136673255, lon: 92.86558868596603,
            desc: `<h3 class="font-semibold text-lg mb-2">Театр имени Пушкина</h3>
             <p>Во время войны принимал эвакуированные труппы, шли гастрольные спектакли.</p>`,
            photos: []
        },
        {
            id: "krs-sci-center",
            name: "Красноярский научный центр СО РАН",
            lat: 55.992011284930754, lon: 92.76505348243589,
            desc: `<h3 class="font-semibold text-lg mb-2">Красноярский научный центр СО РАН</h3>
             <p>Сюда перемещались НИИ; учёные продолжали исследования для нужд обороны.</p>`,
            photos: []
        },
    ]
};
export default CULTURE_RU;

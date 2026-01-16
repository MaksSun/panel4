// ========= src/i18n/dikson.ru.js =========
// Русская локаль для модалки "Оборона Диксона"

const DIKSON_RU = {
    icon: "/icons/crosshair.svg",
    buttons: {
        start: "Тур по точкам",
        stop: "Остановить тур",
        close_aria: "Закрыть",
    },
    hint: "Кликните по маркеру или запустите тур",
    photosTitle: "Фотографии",
    // Глобальные размеры карусели (можно переопределять на уровне точки)
    gallery: { width: 260, height: 180, btnSize: 36, iconSize: 18 },

    points: [
        // { id, name, lat, lon, desc, photos?: [] }
        {
            id: "dikson-port",
            name: "Порт Диксон",
            lat: 73.50690318533914,
            lon: 80.51628583073531,
            desc: `
        <h3 class="font-semibold text-lg mb-2">Порт Диксон</h3>
        <p>Главная база и посёлок на одноимённом острове. 27 августа 1942 года подвергся атаке тяжёлого крейсера
        «Адмирал Шеер»; здесь находились склады, радиостанция и причалы.</p>
      `,
            photos: [
                // "/media/dikson/port/1.jpg",
                // "/media/dikson/port/2.jpg",
            ],
        },
    ],
};

export default DIKSON_RU;

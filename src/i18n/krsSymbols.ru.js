// ========= src/i18n/krsSymbols.ru.js =========
const RU_SYMBOLS = {
    mainTabs: [
        { id: "coat", label: "Герб" },
        { id: "flag", label: "Флаг" },
        { id: "hymn", label: "Гимн" },
    ],
    subTabs: [
        { id: "desc", label: "Описание" },
        { id: "hist", label: "История" },
    ],
    sections: {
        coat: {
            descHtml: `
        <p><strong>Герб Красноярска</strong> — красный щит с серебряным львом, держащим золотой скипетр.
        Щит увенчан золотой пятибашенной короной. Утверждён решением городского Совета
        <strong>17 декабря 2004 года</strong>.</p>
        <p>Лев — сила и защита; скипетр — власть и достоинство; красный — храбрость и героизм;
        корона — исторический статус административного центра.</p>
      `,
            histHtml: `
        <p>Первый герб утверждён <strong>12 марта 1854 года</strong>: золотой лев с серебряной лопатой
        в воротах крепости на красном поле.</p>
        <p>В 1969 году — индустриальный вариант. В 1994-м восстановлена историческая символика,
        в 2004-м принята современная версия с крепостной короной.</p>
      `,
            imagesDesc: ["./images/Coat_of_arms_of_Krasnoyarsk.png"],
            imagesHist: [
                "./images/Красноярск_Древняя_Русь_значок.jpg",
                "./images/Coat_of_Arms_of_Krasnoyarsk_(Krasnoyarsk_krai)_(1804).png",
                "./images/Coat_of_arms_of_Yeniseysk_Governorate_1878.png",
            ],
        },
        flag: {
            descHtml: `
        <p><strong>Флаг Красноярска</strong> — прямоугольное красное полотнище 2:3 с гербом города в центре.</p>
      `,
            histHtml: `
        <p>Утверждён <strong>30 июня 2004 года</strong> решением городского Совета.
        Ранее официального флага не было.</p>
      `,
            imagesDesc: ["./images/Flag_of_Krasnoyarsk.png"],
            imagesHist: ["./images/Flag_of_Krasnoyarsk_1995.jpg"],
        },
        hymn: {
            descHtml: `
        <p><strong>Гимн Красноярска «Славься, город наш»</strong>. Музыка — <em>В. Назаров</em>,
        слова — <em>Ю. Козлов</em>. Официально утверждён <strong>12 июня 2004 года</strong>.</p>
      `,
            histHtml: `
        <p>Первая попытка создания гимна — 1970-е годы. В 2004 году проведён конкурс; по итогам
        голосования утверждён вариант Назарова и Козлова.</p>
      `,
            audio: "./audio/Гимн Красноярска.m4a",
        },
    },
};

export default RU_SYMBOLS;

/* ========= src/modules/config/menuConfig.js ========= */

export const MENU_TREE = {
  root: {
    items: [
      {
        labelKey: "menu.russia",
        next: "russia_menu",
        video: "./videos/Россия.mp4"
      },
      {
        labelKey: "menu.krasnoyarskCity",
        next: "kras_intro",
        video: "./videos/Красноярск - город трудовой доблести.mp4"
      },
    ],
  },
  russia_menu: {
    items: [
      {
        labelKey: "menu.russiaSymbols",
        modal: "russia",
        video: "./videos/Государственные символы России.mp4"
      },
      {
        labelKey: "menu.kraySymbols",
        modal: "kray",
        video: "./videos/Символы Красноярского края.mp4"
      },
      {
        labelKey: "menu.citySymbols",
        modal: "city",
        video: "./videos/Символы Красноярска.mp4"
      },
    ],
  },
  kras_intro: {
    messageKey: "messages.krasnoyarskIntro",
    next: "kras_menu",
  },
  kras_menu: {
    items: [
      {
        labelKey: "menu.industry",
        modal: "industry",
        video: "./videos/Промышленность.mp4"
      },
      {
        labelKey: "menu.hospitals",
        modal: "hosp",
        video: "./videos/Госпиталь.mp4"
      },
      {
        labelKey: "menu.railway",
        modal: "rail",
        video: "./videos/ЖД.mp4"
      },
      {
        labelKey: "menu.culture",
        modal: "culture",
        video: "./videos/Культура, Образование, Наука.mp4"
      },
      {
        labelKey: "menu.alsib",
        modal: "alsib",
        video: "./videos/Секретная трасса Аляска-Сибирь.mp4"
      },
      {
        labelKey: "menu.dikson",
        modal: "dikson",
        video: "./videos/Оборона Диксона.mp4"
      },
    ],
  },
};

// Функция для легкого добавления новых пунктов меню
export const addMenuItem = (menuKey, item) => {
  if (MENU_TREE[menuKey] && MENU_TREE[menuKey].items) {
    MENU_TREE[menuKey].items.push(item);
  }
};

// Функция для создания нового меню
export const createMenu = (key, config) => {
  MENU_TREE[key] = config;
};


// ========= src/i18n/index.js =========
import ru from "./ru";
import en from "./en";

const DICTS = { ru, en };
export function getDict(lang = "en") {
  return DICTS[lang] || ru;
}

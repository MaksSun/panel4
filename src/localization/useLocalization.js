import ru from './ru';

// поддерживаем пока один язык
export const useLocalization = (language = 'ru') => {
  const dict = language === 'ru' ? ru : ru;

  // "widgets.weather" → строка или сам путь, если ключа нет
  const t = (path) =>
    path.split('.').reduce((obj, key) => (obj && obj[key] !== undefined ? obj[key] : path), dict);

  return { t, language, translations: dict };
};

// 👇 добавьте default-экспорт, чтобы можно было импортировать как default при желании
export default useLocalization;

export const languages = ['he', 'en', 'ru'] as const;
export type Language = (typeof languages)[number];

export const isRtl = (lang: Language) => lang === 'he';

export const dictionary = {
  he: {
    title: 'סיורי נדל"ן וירטואליים ב-360°',
    subtitle: 'פלטפורמת SaaS מהירה להצגת נכסים אונליין',
    viewDemo: 'צפה בדמו',
    contact: 'צור קשר',
    roomLabel: 'חדר',
    loading: 'טוען סיור...'
  },
  en: {
    title: 'Virtual 360° Real Estate Tours',
    subtitle: 'Fast SaaS platform for online property showcasing',
    viewDemo: 'View Demo',
    contact: 'Contact',
    roomLabel: 'Room',
    loading: 'Loading tour...'
  },
  ru: {
    title: 'Виртуальные 360° туры недвижимости',
    subtitle: 'Быстрая SaaS платформа для онлайн-презентации объектов',
    viewDemo: 'Смотреть демо',
    contact: 'Связаться',
    roomLabel: 'Комната',
    loading: 'Загрузка тура...'
  }
};

export function getDictionary(lang: string) {
  const safeLang = (languages as readonly string[]).includes(lang) ? (lang as Language) : 'he';
  return dictionary[safeLang];
}

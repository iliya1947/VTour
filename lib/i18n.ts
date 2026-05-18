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
    loading: 'טוען סיור...',
    hint: 'לחצו על הנקודות כדי לעבור בין חללים',
    call: 'התקשר',
    fullscreen: 'מסך מלא',
    viewTour: 'לצפייה בסיור',
    noData: 'כרגע אין נכסים להצגה',
    catalogTitle: 'קטלוג דירות לסיור וירטואלי',
    catalogSubtitle: 'בחרו נכס כדי לפתוח סיור 360° אינטראקטיבי'
  },
  en: {
    title: 'Virtual 360° Real Estate Tours',
    subtitle: 'Fast SaaS platform for online property showcasing',
    viewDemo: 'View Demo',
    contact: 'Contact',
    roomLabel: 'Room',
    loading: 'Loading tour...',
    hint: 'Tap the hotspots to move around',
    call: 'Call',
    fullscreen: 'Fullscreen',
    viewTour: 'View Tour',
    noData: 'No listings available right now',
    catalogTitle: 'Apartments with Virtual Tours',
    catalogSubtitle: 'Browse available homes and open an interactive 360° tour'
  },
  ru: {
    title: 'Виртуальные 360° туры недвижимости',
    subtitle: 'Быстрая SaaS платформа для онлайн-презентации объектов',
    viewDemo: 'Смотреть демо',
    contact: 'Связаться',
    roomLabel: 'Комната',
    loading: 'Загрузка тура...',
    hint: 'Нажмите на точки, чтобы перемещаться',
    call: 'Позвонить',
    fullscreen: 'Полный экран',
    viewTour: 'Смотреть тур',
    noData: 'Список объектов пока пуст',
    catalogTitle: 'Каталог квартир с виртуальными турами',
    catalogSubtitle: 'Выберите объект и откройте интерактивный 360° тур'
  }
};

export function getDictionary(lang: string) {
  const safeLang = (languages as readonly string[]).includes(lang) ? (lang as Language) : 'he';
  return dictionary[safeLang];
}

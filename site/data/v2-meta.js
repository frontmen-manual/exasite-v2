/* Exasite Help Center — структура (UA v2.0, 26.11.2026).
   Зміст статей — content-exaNN.js (те саме джерело, з якого зібрано .docx EXA-01…14 UA v2.0 / v1.0).
   Щоб оновити інструкцію, змініть дані у файлах; верстку (app.js) чіпати не потрібно. */
window.HC = window.HC || { articles: [], demos: {} };
HC.demos = HC.demos || {};

HC.meta = {
  product: 'Exasite',
  updated: '26.11.2026',
  sources: [
    { code: 'EXA-01', title: 'Початок роботи', version: 'UA v2.0', en: '—', status: 'Переписано за інтерфейсом 26.11.2026' },
    { code: 'EXA-02', title: 'Структура сайту', version: 'UA v2.0', en: '—', status: 'Переписано за інтерфейсом 26.11.2026' },
    { code: 'EXA-03', title: 'Керування сторінками', version: 'UA v2.0', en: '—', status: 'Переписано за інтерфейсом 26.11.2026' },
    { code: 'EXA-04', title: 'Конструктор сторінок', version: 'UA v2.0', en: '—', status: 'Переписано за інтерфейсом 26.11.2026' },
    { code: 'EXA-05', title: 'Сітка, відступи й адаптивність', version: 'UA v1.0', en: '—', status: 'Новий текст 26.11.2026' },
    { code: 'EXA-06', title: 'Снапшоти', version: 'UA v1.0', en: '—', status: 'Новий розділ 26.11.2026' },
    { code: 'EXA-07', title: 'Мови й переклад', version: 'UA v1.0', en: '—', status: 'Новий розділ 26.11.2026' },
    { code: 'EXA-08', title: 'Тексти й медіа', version: 'UA v1.0', en: '—', status: 'Новий текст 26.11.2026' },
    { code: 'EXA-09', title: 'Адреси й редиректи', version: 'UA v1.0', en: '—', status: 'Новий текст 26.11.2026' },
    { code: 'EXA-10', title: 'Бази даних', version: 'UA v1.0', en: '—', status: 'Новий текст 26.11.2026' },
    { code: 'EXA-11', title: 'Користувачі, ролі й налаштування', version: 'UA v1.0', en: '—', status: 'Новий текст 26.11.2026' },
    { code: 'EXA-12', title: 'Перевірка й публікація', version: 'UA v1.0', en: '—', status: 'Новий розділ 26.11.2026' },
    { code: 'EXA-13', title: 'Практичні задачі', version: 'UA v1.0', en: '—', status: 'Новий розділ 26.11.2026' },
    { code: 'EXA-14', title: 'Питання й словник', version: 'UA v1.0', en: '—', status: 'Новий розділ 26.11.2026' }
  ],
  planned: {}
};

HC.categories = [
  { id: 'start', code: 'EXA-01', title: 'Початок роботи', icon: 'compass', desc: 'Вхід, робоча область, меню, перше редагування тексту й фото, перевірка на смартфоні.' },
  { id: 'structure', code: 'EXA-02', title: 'Структура сайту', icon: 'tree', desc: '«Структура сайту», «Мапа сайту», створення, порядок і видалення сторінок.' },
  { id: 'pages', code: 'EXA-03', title: 'Керування сторінками', icon: 'sliders', desc: 'Назва, аліас, активність, місця показу в меню, шаблон.' },
  { id: 'builder', code: 'EXA-04', title: 'Конструктор сторінок', icon: 'blocks', desc: 'Зони, бібліотека «Модулі», блоки, тексти, фото, порядок, анонси.' },
  { id: 'grid', code: 'EXA-05', title: 'Сітка, відступи й адаптивність', icon: 'sliders', desc: 'Сітка, мітка блока, відступи «Авто / Вручну», Desktop і Mobile.' },
  { id: 'snapshots', code: 'EXA-06', title: 'Снапшоти', icon: 'blocks', desc: 'Збереження блоків і зон для повторного використання.' },
  { id: 'languages', code: 'EXA-07', title: 'Мови й переклад', icon: 'compass', desc: 'Мовні версії, нова мова, автоматичний переклад.' },
  { id: 'media', code: 'EXA-08', title: 'Тексти й медіа', icon: 'sliders', desc: 'Фотобанк, ALT, відеобанк, тексти інтерфейсу.' },
  { id: 'seo', code: 'EXA-09', title: 'Адреси й редиректи', icon: 'tree', desc: 'Аліас сторінки, «Стандартний 301» і «Канонічний URL».' },
  { id: 'databases', code: 'EXA-10', title: 'Бази даних', icon: 'tree', desc: 'Бази, поля, картки, прив’язка до розділів, теги.' },
  { id: 'users', code: 'EXA-11', title: 'Користувачі, ролі й налаштування', icon: 'sliders', desc: 'Користувачі, відмінності ролей, налаштування проєкту.' },
  { id: 'publish', code: 'EXA-12', title: 'Перевірка й публікація', icon: 'compass', desc: 'Коли зміни бачать відвідувачі, «Відображати приховане», чек-лист.' },
  { id: 'tips', code: 'EXA-13', title: 'Поради й рекомендації', icon: 'compass', desc: 'Розміри й вага фото, SEO, як писати тексти для сайту.' },
  { id: 'faq', code: 'EXA-14', title: 'Питання й словник', icon: 'compass', desc: 'Відповіді на часті питання і терміни простими словами.' }
];

HC.quickstart = {
  title: 'Швидкий старт',
  lead: 'Вісім коротких уроків для щоденних оновлень. Після них ви знайдете потрібну сторінку, зміните текст або фото й перевірите результат. Для щоденних оновлень цього достатньо.',
  lessons: [
    { slug: 'welcome', note: 'Що вміє платформа і з чого почати' },
    { slug: 'platform-basics', note: 'Сторінка → зона → блок → елемент' },
    { slug: 'login', note: 'Вхід на платформу' },
    { slug: 'workspace', note: 'Де які панелі й кнопки' },
    { slug: 'open-page', demo: 'open-page', note: 'Як дістатися до потрібної сторінки' },
    { slug: 'edit-text', demo: 'edit-text', note: 'Як змінити текст — збереження автоматичне' },
    { slug: 'replace-image', demo: 'replace-image', note: 'Як замінити фото з фотобанку' },
    { slug: 'visitor-preview', demo: 'visitor-check', note: 'Як перевірити сторінку очима відвідувача' }
  ]
};

HC.popular = [
  { slug: 'open-page', title: 'Знайти й відкрити сторінку', icon: 'find' },
  { slug: 'edit-text', title: 'Змінити текст або заголовок', icon: 'text' },
  { slug: 'replace-image', title: 'Замінити зображення', icon: 'image' },
  { slug: 'create-page', title: 'Створити нову сторінку', icon: 'newpage' },
  { slug: 'page-settings#page-activity', title: 'Увімкнути сторінку на сайті', icon: 'eye' },
  { slug: 'add-block', title: 'Додати блок на сторінку', icon: 'blocks' },
  { slug: 'photo-guide', title: 'Які розміри фото завантажувати', icon: 'image' },
  { slug: 'page-urls#redirects', title: 'Додати редирект', icon: 'link' }
];

/* Контакт підтримки проєкту. ТЕСТОВІ ДАНІ — замініть на реальні ім’я та email менеджера (рішення Марії: в останню чергу). */
HC.support = {
  name: 'Ім’я Прізвище',
  role: { uk: 'Менеджер проєкту', en: 'Project manager' },
  email: 'manager@example.com',
  test: true
};

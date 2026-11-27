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
    { code: 'EXA-11', title: 'Користувачі й налаштування', version: 'UA v1.0', en: '—', status: 'Новий текст 26.11.2026' },
    { code: 'EXA-12', title: 'Перевірка й публікація', version: 'UA v1.0', en: '—', status: 'Новий розділ 26.11.2026' },
    { code: 'EXA-13', title: 'Поради й рекомендації', version: 'UA v1.1', en: '—', status: 'Новий розділ 27.11.2026' },
    { code: 'EXA-14', title: 'Питання й словник', version: 'UA v1.0', en: '—', status: 'Новий розділ 26.11.2026' }
  ],
  planned: {}
};

HC.categories = [
  { id: 'start', code: 'EXA-01', title: 'Початок роботи', icon: 'c_start', desc: 'Вхід, робоча область, меню, перше редагування тексту й фото, перевірка на смартфоні.' },
  { id: 'structure', code: 'EXA-02', title: 'Структура сайту', icon: 'c_structure', desc: '«Структура сайту», «Мапа сайту», створення, порядок і видалення сторінок.' },
  { id: 'pages', code: 'EXA-03', title: 'Керування сторінками', icon: 'c_pages', desc: 'Назва, аліас, активність, місця показу в меню, шаблон.' },
  { id: 'builder', code: 'EXA-04', title: 'Конструктор сторінок', icon: 'c_builder', desc: 'Зони, бібліотека «Модулі», блоки, тексти, фото, порядок, анонси.' },
  { id: 'grid', code: 'EXA-05', title: 'Сітка, відступи й адаптивність', icon: 'c_grid', desc: 'Сітка, мітка блока, відступи «Авто / Вручну», Desktop і Mobile.' },
  { id: 'snapshots', code: 'EXA-06', title: 'Снапшоти', icon: 'c_snapshots', desc: 'Збереження блоків і зон для повторного використання.' },
  { id: 'languages', code: 'EXA-07', title: 'Мови й переклад', icon: 'c_languages', desc: 'Мовні версії, нова мова, автоматичний переклад.' },
  { id: 'media', code: 'EXA-08', title: 'Тексти й медіа', icon: 'c_media', desc: 'Фотобанк, ALT, відеобанк, тексти інтерфейсу.' },
  { id: 'seo', code: 'EXA-09', title: 'Адреси й редиректи', icon: 'c_seo', desc: 'Аліас сторінки, «Стандартний 301» і «Канонічний URL».' },
  { id: 'databases', code: 'EXA-10', title: 'Бази даних', icon: 'c_databases', desc: 'Бази, поля, картки, прив’язка до розділів, теги.' },
  { id: 'users', code: 'EXA-11', title: 'Користувачі й налаштування', icon: 'c_users', desc: 'Користувачі платформи й налаштування проєкту.' },
  { id: 'publish', code: 'EXA-12', title: 'Перевірка й публікація', icon: 'c_publish', desc: 'Коли зміни бачать відвідувачі, «Відображати приховане», чек-лист.' },
  { id: 'tips', code: 'EXA-13', title: 'Поради й рекомендації', icon: 'c_tips', desc: 'Розміри й вага фото, SEO, як писати тексти для сайту.' },
  { id: 'faq', code: 'EXA-14', title: 'Питання й словник', icon: 'c_faq', desc: 'Відповіді на часті питання і терміни простими словами.' }
];

HC.quickstart = {
  title: 'Швидкий старт',
  lead: 'Вісім коротких уроків для щоденних оновлень. Після них ви знайдете потрібну сторінку, зміните текст або фото й перевірите результат. Для щоденних оновлень цього достатньо.',
  lessons: [
    { slug: 'welcome', demo: 'welcome-tour', note: 'Що вміє платформа і з чого почати' },
    { slug: 'platform-basics', demo: 'page-parts', note: 'Сторінка → зона → блок → елемент' },
    { slug: 'login', demo: 'login', note: 'Вхід на платформу' },
    { slug: 'workspace', demo: 'workspace-tour', note: 'Де які панелі й кнопки' },
    { slug: 'open-page', demo: 'open-page', note: 'Як дістатися до потрібної сторінки' },
    { slug: 'edit-text', demo: 'edit-text', note: 'Як змінити текст — збереження автоматичне' },
    { slug: 'replace-image', demo: 'photo-to-block', note: 'Як замінити фото з фотобанку' },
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

/* Контакт підтримки проєкту. Поки не задано — блок радить написати менеджеру у звичний канал (без тестових даних).
   Щоб показати контакт: name — ім’я менеджера, email — адреса (рішення Марії). */
HC.support = {
  name: '',
  role: { uk: 'Менеджер проєкту', en: 'Project manager' },
  email: ''
};

/* Псевдоніми старих адрес статей (аудит 27.11, HC-03). Статті об’єднували й перейменовували —
   старі закладки й посилання ведуть сюди. Правило: адресу статті не видаляємо, а додаємо псевдонім. */
HC.aliases = {
  'page-activity': 'page-settings--page-activity', 'menu-visibility': 'page-settings--menu-visibility',
  'page-open-options': 'page-settings', 'page-language-options': 'page-settings', 'page-general-options': 'page-settings', 'page-save-check': 'page-settings', 'faq-pages': 'page-settings',
  'redirects': 'page-urls--redirects', 'redirects-what': 'page-urls--redirects', 'redirects-list': 'page-urls--redirects', 'redirects-add': 'page-urls--redirects', 'redirects-edit': 'page-urls--redirects', 'faq-redirects': 'page-urls--redirects',
  'hidden-content': 'publish-model--hidden-content', 'publish-check': 'publish-model--publish-check',
  'settings': 'users-roles--settings', 'settings-where': 'users-roles--settings', 'settings-admin': 'users-roles--settings', 'settings-social': 'users-roles--settings', 'settings-scripts': 'users-roles--settings', 'settings-microdata': 'users-roles--settings', 'settings-security': 'users-roles--settings', 'faq-settings': 'users-roles--settings',
  'add-language': 'languages--add-language', 'auto-translate': 'languages--auto-translate',
  'snapshot-block': 'snapshots--snapshot-block', 'snapshot-zone': 'snapshots--snapshot-zone',
  'task-news': 'db-cards', 'task-service-page': 'create-page', 'task-update-text': 'edit-text', 'task-rename-page': 'page-urls', 'task-reuse-block': 'snapshots',
  'top-panel': 'menus', 'left-panel': 'workspace', 'grid-hidden': 'publish-model--hidden-content', 'profile-language': 'menus', 'faq-start': 'faq',
  'site-structure-basics': 'structure-overview', 'faq-structure': 'faq',
  'add-microblock': 'add-block', 'block-actions': 'block-select', 'two-columns': 'create-zone', 'spacing-basics': 'spacing', 'faq-builder': 'faq',
  'spacing-concepts': 'spacing', 'grid-page': 'grid', 'spacing-boundaries': 'spacing', 'spacing-vertical': 'spacing', 'spacing-offset': 'spacing', 'spacing-auto-manual': 'spacing', 'spacing-zone-or-block': 'spacing', 'spacing-two-columns': 'spacing', 'spacing-desktop-mobile': 'mobile-spacing', 'spacing-howto': 'spacing', 'spacing-global': 'spacing-settings', 'spacing-check': 'spacing', 'faq-spacing': 'faq',
  'media-where': 'photobank', 'photobank-upload': 'photobank', 'photobank-describe': 'photo-details', 'media-on-page': 'block-images', 'videobank-edit': 'videobank', 'faq-media': 'faq',
  'db-what': 'databases', 'db-list': 'databases', 'db-create': 'databases', 'db-link-section': 'db-sections', 'db-add-element': 'db-cards', 'db-element-page': 'db-cards', 'db-tags': 'tags', 'faq-db': 'faq'
};

/* Синоніми пошуку (аудит 27.11, HC-04): слова в одній групі шукаються одне за одним.
   Додавайте слова, якими клієнти реально питають; англійські — щоб пошук працював і в EN-режимі. */
HC.synonyms = [
  ['фото', 'зображення', 'картинка', 'картинку', 'картинки', 'фотка', 'фотку', 'фотографія', 'фотографію', 'image', 'images', 'photo', 'picture'],
  ['змінити', 'замінити', 'поміняти', 'оновити', 'редагувати', 'виправити', 'change', 'edit', 'replace', 'update'],
  ['редирект', 'редірект', 'переадресація', 'переадресацію', 'перенаправлення', 'перенаправити', 'redirect', 'redirects'],
  ['аліас', 'alias', 'slug', 'url'],
  ['seo', 'сео', 'пошукова оптимізація', 'пошукових систем', 'google', 'гугл'],
  ['снапшот', 'снапшоти', 'snapshot', 'snapshots'],
  ['переклад', 'автопереклад', 'перекласти', 'перекладач', 'translate', 'translation', 'deepl'],
  ['відступ', 'відступи', 'padding', 'margin', 'spacing'],
  ['кеш', 'cache', 'f5', 'перезавантажте'],
  ['історія', 'undo', 'відкат', 'відновити', 'повернути'],
  ['мобільна', 'мобільний', 'мобільну', 'телефон', 'телефоні', 'смартфон', 'смартфоні', 'mobile', 'phone'],
  ['жирний', 'жирним', 'курсив', 'bold', 'italic', 'форматування'],
  ['гіперпосилання', 'посилання', 'link', 'links'],
  ['cms', 'адмінка', 'адмінку', 'адмінпанель', 'admin', 'платформа'],
  ['h1', 'h2', 'heading', 'заголовок'],
  ['сторінка', 'сторінку', 'page', 'pages'],
  ['блок', 'block', 'blocks', 'модуль'],
  ['мова', 'мову', 'мови', 'language', 'languages'],
  ['новина', 'новину', 'новини', 'news', 'картка'],
  ['опублікувати', 'публікація', 'публікацію', 'publish', 'увімкнути'],
  ['пароль', 'password'],
  ['текст', 'тексти', 'text', 'texts'],
  ['title', 'назва'],
  ['створити', 'create', 'додати', 'add', 'new'],
  ['видалити', 'delete', 'remove'],
  ['користувач', 'користувача', 'user', 'users', 'роль', 'role', 'права'],
  ['меню', 'menu', 'навігація'],
  ['футер', 'footer', 'підвал'], ['хедер', 'header', 'шапка'],
  ['сітка', 'grid', 'колонки']
];

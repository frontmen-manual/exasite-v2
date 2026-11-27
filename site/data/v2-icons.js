/* Словник іконок (UA v2.0, 26.11.2026). Іконки згруповано за місцем на екрані.
   crop — фрагмент оригінального кадру v2 (img/crops/…; генерує docs/ua_v2/build_hc.py), full — повний кадр для контексту.
   glyph — умовне позначення з набору прототипу (не скриншот). */
HC.iconGroups = [
  { id: 'left', crop: 'left-panel', full: 'EXA-01_S02', more: 'workspace#left',
    uk: { title: 'Ліва панель', where: 'Ліворуч від сторінки в робочій області' },
    en: { title: 'Left sidebar', where: 'To the left of the page in the workspace' },
    items: [
      { glyph: 'monitor', uk: ['Монітор (Desktop)', 'Вигляд сторінки для комп’ютера. Також вибирає, для якого вигляду ви налаштовуєте відступи.', 'desktop-mobile'], en: ['Monitor (Desktop)', 'Desktop view of the page.', 'desktop-mobile'] },
      { glyph: 'phone', uk: ['Смартфон (Mobile)', 'Вигляд для смартфона, 430 px.', 'desktop-mobile'], en: ['Phone (Mobile)', 'Smartphone view, 430 px.', 'desktop-mobile'] },
      { glyph: 'toggle', uk: ['Сітка', 'Показує колонки сітки 1…24. Відвідувачі сітку не бачать.', 'grid'], en: ['Grid', 'Shows grid columns 1…24.', 'grid'] },
      { glyph: 'toggle', uk: ['Відображати приховане', 'Показує вимкнені блоки блідими. Увімкнено за замовчуванням. Нічого не публікує.', 'publish-model#hidden-content'], en: ['Show hidden', 'Shows disabled blocks faded.', 'publish-model#hidden-content'] }
    ] },
  { id: 'preview', crop: 'preview', full: 'EXA-01_S09', more: 'visitor-preview',
    uk: { title: 'Перегляд для відвідувача', where: 'Праворуч унизу робочої області' },
    en: { title: 'Visitor preview', where: 'Bottom right of the workspace' },
    items: [
      { glyph: 'preview', uk: ['Відкрити нову вкладку як для відвідувача', 'Відкриває сторінку без панелей і без вимкнених блоків.', 'visitor-preview'], en: ['Open a new tab as a visitor', 'Opens the page without panels.', 'visitor-preview'] }
    ] },
  { id: 'sitemap', crop: 'sitemap-actions', full: 'EXA-02_S03', more: 'sitemap#actions',
    uk: { title: 'Кнопки біля сторінки в «Мапі сайту»', where: 'Ліворуч від назви сторінки при наведенні' },
    en: { title: 'Page buttons in the Sitemap', where: 'Left of the page name on hover' },
    items: [
      { glyph: 'drag', uk: ['Перетягнути, щоб змінити порядок', 'Затисніть і перетягніть сторінку.', 'page-order-delete'], en: ['Drag to reorder', 'Hold and drag the page.', 'page-order-delete'] },
      { glyph: 'plus', uk: ['Додати підрозділ', 'Створює дочірню сторінку (вікно «Створення розділу»).', 'create-page'], en: ['Add subsection', 'Creates a child page.', 'create-page'] },
      { glyph: 'eye', uk: ['Око', 'Вмикає або вимикає сторінку в цій мові.', 'page-settings#page-activity'], en: ['Eye', 'Turns the page on or off in this language.', 'page-settings#page-activity'] },
      { glyph: 'pencil', uk: ['Редагування сторінки', 'Форма налаштувань сторінки.', 'page-settings'], en: ['Edit page', 'Page settings form.', 'page-settings'] },
      { glyph: 'clip', uk: ['З’єднання з базою даних', 'Прив’язує базу даних до сторінки.', 'db-sections'], en: ['Database connection', 'Links a database to the page.', 'db-sections'] },
      { glyph: 'trash', uk: ['Видалити', 'Видаляє сторінку.', 'page-order-delete'], en: ['Delete', 'Deletes the page.', 'page-order-delete'] }
    ] },
  { id: 'zone', crop: 'zone-strip', full: 'EXA-04_S04', more: 'zone-actions',
    uk: { title: 'Смуга зони', where: 'Ліворуч від зони при наведенні курсора' },
    en: { title: 'Zone strip', where: 'Left of a zone on hover' },
    items: [
      { glyph: 'plus', uk: ['Додати зону', '«+» над і під зоною — нова зона (вікно «Створення зони»).', 'create-zone'], en: ['Add zone', 'New zone above or below.', 'create-zone'] },
      { glyph: 'gear', uk: ['Налаштування зони', 'Вимкнути, зберегти як снапшот, видалити; відступи зони.', 'zone-actions'], en: ['Zone settings', 'Disable, save as snapshot, delete; spacing.', 'zone-actions'] },
      { glyph: 'half', uk: ['Редагування теми', '«Прозорий» або «Прозорий на весь екран».', 'zone-actions'], en: ['Edit theme', 'Transparent or full-screen transparent.', 'zone-actions'] },
      { glyph: 'updown', uk: ['Підняти зону / Опустити зону', 'Змінює порядок зон.', 'zone-actions'], en: ['Move zone up / down', 'Changes zone order.', 'zone-actions'] }
    ] },
  { id: 'block', crop: 'block-btns', full: 'EXA-04_S11', more: 'block-select',
    uk: { title: 'Кнопки вибраного блока', where: 'Ліворуч від блока після кліку в порожнє місце блока' },
    en: { title: 'Selected block buttons', where: 'Left of a selected block' },
    items: [
      { glyph: 'gear', uk: ['Налаштування', 'Вимкнути, «Зберегти як снапшот», «Відступи».', 'block-select'], en: ['Settings', 'Disable, save as snapshot, spacing.', 'block-select'] },
      { glyph: 'eye', uk: ['Увімкнути / Вимкнути', 'Показує або ховає блок для відвідувачів. Новий блок вимкнений.', 'block-select'], en: ['Enable / Disable', 'Shows or hides the block.', 'block-select'] },
      { glyph: 'trash', uk: ['Видалити', 'Видаляє блок у всіх мовах (з підтвердженням).', 'block-order'], en: ['Delete', 'Deletes the block in all languages.', 'block-order'] },
      { glyph: 'updown', uk: ['Підняти вгору / Опустити вниз', 'Праворуч від блока: змінює порядок блоків.', 'block-order'], en: ['Move up / down', 'Right of the block: reorders blocks.', 'block-order'] }
    ] },
  { id: 'announce', crop: 'announce-panel', full: 'EXA-04_S28', more: 'announce-blocks#card',
    uk: { title: 'Кнопки картки анонсу', where: 'Ліворуч від картки в анонсному блоці після кліку по мітці «Картка»' },
    en: { title: 'Announcement card buttons', where: 'Left of a card in an announcement block' },
    items: [
      { glyph: 'pencil', uk: ['Редагувати контент', 'Відкриває матеріал (картку бази).', 'db-cards'], en: ['Edit content', 'Opens the database card.', 'db-cards'] },
      { glyph: 'clip', uk: ['Статична / динамічна картка', 'Вибір: матеріал за правилом блока або конкретний матеріал.', 'announce-blocks#card'], en: ['Static / dynamic card', 'Rule-based or a chosen item.', 'announce-blocks#card'] }
    ] },
  { id: 'quick', crop: 'quick-add', full: 'EXA-04_S19', more: 'add-block#quick',
    uk: { title: 'Панель швидкого додавання', where: 'Під вибраним блоком' },
    en: { title: 'Quick-add bar', where: 'Below the selected block' },
    items: [
      { glyph: 'plus', uk: ['Додати блок', 'Відкриває бібліотеку «Модулі».', 'modules-library'], en: ['Add block', 'Opens the Modules library.', 'modules-library'] },
      { text: 'ttl', uk: ['ttl', 'Title — заголовок.', 'add-block#quick'], en: ['ttl', 'Title.', 'add-block#quick'] },
      { text: 'txt', uk: ['txt', 'Text or List — текст або список.', 'add-block#quick'], en: ['txt', 'Text or List.', 'add-block#quick'] },
      { text: 'gap', uk: ['gap', 'Gap — порожній відступ.', 'add-block#quick'], en: ['gap', 'Gap.', 'add-block#quick'] },
      { text: 'quo', uk: ['quo', 'Quote — цитата.', 'add-block#quick'], en: ['quo', 'Quote.', 'add-block#quick'] },
      { text: 'img', uk: ['img', 'Image real size — зображення.', 'add-block#quick'], en: ['img', 'Image real size.', 'add-block#quick'] }
    ] },
  { id: 'dialog', crop: 'dialog-ok', full: 'EXA-04_S03', more: 'create-zone',
    uk: { title: 'Кнопки вікон', where: 'Праворуч унизу вікон «Створення зони», «Модулі», «Створення розділу» та інших' },
    en: { title: 'Dialog buttons', where: 'Bottom right of dialogs' },
    items: [
      { glyph: 'x', uk: ['Хрестик («Скасувати»)', 'Закриває вікно без змін.', 'create-zone'], en: ['Cross (Cancel)', 'Closes without changes.', 'create-zone'] },
      { glyph: 'check', uk: ['Галочка («Додати», «Створити», «Зберегти»)', 'Підтверджує дію.', 'create-zone'], en: ['Check mark', 'Confirms.', 'create-zone'] }
    ] }
];

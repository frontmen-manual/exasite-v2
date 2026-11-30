/* EXA-08 "Texts and media" — EN v2.0 (30.11.2026), translated from UA v2.0. */
HC.en.articles.push(

{ slug: 'photobank', cat: 'media', level: 1,
  title: 'Photo bank: uploading photos',
  source: 'EXA-08 v2.0 · topic 01',
  lead: 'All site images are stored in one place.',
  outcome: 'New photos will appear in the photo bank, and you will be able to insert them into any block.',
  blocks: [
    { t: 'p', html: 'The <b>Photo bank</b> is the library of all site images. From here, photos are inserted into blocks, and this is also where you fill in their descriptions for search engines. Open “Menu” → “Photo bank”.' },
    { t: 'steps', items: [
      { html: 'Click “Add photo +”. The “Upload multiple images” window opens.', img: 'EXA-08_S01_EN', cap: 'The “Upload multiple images” window' },
      { html: 'Click “Click to select (0/10)” and choose up to 10 JPG or PNG files, each up to 10 MB.' },
      { html: 'Check the list: “Upload more” adds files, ✕ removes a file you do not need, “Clear all” removes all of them. Click “Add to the photo bank (N)”.', img: 'EXA-08_S02_EN', cap: 'Two files selected: “Add to the photo bank (2)”' },
      { html: 'The photos appear in the list with the file name and size in pixels.', img: 'EXA-08_S03_EN', cap: 'Photos in the photo bank' }
    ] },
    { t: 'callout', kind: 'tip', html: 'The platform automatically converts uploaded photos to WebP. This format is lighter, so pages load faster. You do not need to convert anything in advance.' },
    { t: 'callout', kind: 'note', html: 'Give files clear names (for example, “team-office.jpg”): this makes photos easier to find by name (“Search by name, alt, source...”). Sorting: “By name” or “By date”.' }
  ],
  related: ['photo-details', 'block-images']
},

{ slug: 'photo-details', cat: 'media', level: 2,
  title: 'Photo description: ALT, TITLE, source',
  source: 'EXA-08 v2.0 · topic 02',
  lead: 'Photo descriptions are filled in for each language.',
  outcome: 'The photo will have an alternative description and a title in the languages you need.',
  blocks: [
    { t: 'steps', items: [
      { html: 'In the “Photo bank”, hover over a photo and click ✎ “Photobank editing”. (The “Delete” trash icon deletes the photo.)', img: 'EXA-08_S04_EN', cap: 'Photo buttons: “Photobank editing” and “Delete”' },
      { html: 'In the “Photobank editing” form, fill in the fields for each language and click “Save”.', img: 'EXA-08_S05_EN', cap: 'Photo fields for the UA (Ukrainian) language' }
    ] },
    { t: 'table', head: ['Field', 'What it is for', 'Example'], rows: [
      ['“Alternative description (ALT)”', 'Describes what the photo shows, for search engines and screen readers.', '“Company team in the office”'],
      ['“Title (TITLE)”', 'A tooltip shown when you hover over the photo.', '“Our team”'],
      ['“Source (URL)”', 'Where the photo comes from (author, stock photo site).', 'https://…'],
      ['“Description”', 'An additional description of the photo.', '—']
    ] },
    { t: 'callout', kind: 'tip', html: 'ALT describes what is shown, briefly and without starting with “photo of…”. For decorative photos, you can leave ALT empty.' }
  ],
  related: ['photobank', 'block-images']
},

{ slug: 'videobank', cat: 'media', level: 2,
  title: 'Video bank',
  source: 'EXA-08 v2.0 · topic 03',
  lead: 'Videos from YouTube / Vimeo or your own files.',
  outcome: 'The video will appear in the “Video bank” with a cover.',
  blocks: [
    { t: 'steps', items: [
      { html: 'Open “Menu” → “Video bank” and click “Add video +”.' },
      { html: 'In the “Add video” window, fill in “Title” for each language and choose the “Video type”: “YouTube / Vimeo” or “Upload own”.', img: 'EXA-08_S06_EN', cap: 'The “Add video” window' },
      { html: 'For YouTube / Vimeo, paste the link into “YouTube / Vimeo URL” and click the check mark.' },
      { html: 'The video appears in the list. Buttons on the card: “Edit video”, “Delete”, “Watch”.', img: 'EXA-08_S07_EN', cap: 'Video card in the “Video bank”' }
    ] },
    { t: 'p', html: '“Edit video” has a “Cover” section with “Main image” and “Mobile image”. For YouTube, the platform fetches the cover automatically.' },
    { t: 'fig', img: 'EXA-08_S08_EN', cap: '“Edit video”: cover and player' },
    { t: 'callout', kind: 'note', html: 'Whether you can show a video on a page depends on your site’s blocks: if there is no video block in “Modules”, contact your project manager.' }
  ],
  related: ['photobank']
},

{ slug: 'interface-texts', cat: 'media', level: 2,
  title: 'Interface texts',
  source: 'EXA-08 v2.0 · topic 04',
  lead: 'The site’s system texts: buttons, labels, messages, the cookie banner.',
  outcome: 'You will find and change a system text of the site, such as the text on a button.',
  blocks: [
    { t: 'p', html: '<b>Interface texts</b> are texts that do not belong to a specific block: button texts (“More details”, “Learn more”), field labels, cookie banner texts, the site name in the browser tab title. They are changed in “Menu” → “Interface texts”.' },
    { t: 'h2', id: 'page', text: '“On this page”' },
    { t: 'steps', items: [
      { html: 'Open the page that contains the text you need and select “Menu” → “Interface texts” → “On this page”.' },
      { html: 'In the “Interface texts on this page” window, texts are grouped by module (for example, “Databases · On the site”). For each text you see the en, ua and de versions and the system key. Next to the text, click ✎ “Edit”.', img: 'EXA-08_S09_EN', cap: '“Interface texts on this page”' },
      { html: 'In the “Edit interface text” window, change the text for the languages you need (Eng, Укр, De) and click the check mark.', img: 'EXA-08_S10_EN', cap: 'The “Edit interface text” window' }
    ] },
    { t: 'callout', kind: 'note', html: 'Some texts may be missing from the list if they load separately from the page. You can find them in the “All texts” section.' },
    { t: 'h2', id: 'all', text: '“All texts”' },
    { t: 'p', html: '“Menu” → “Interface texts” → “All texts” opens a table of all texts with en, ua and de columns. There is a search field, “Search by key or text”, and filters: module (“All modules”) and where the text is shown (“On the site” or “In the admin panel”).' },
    { t: 'fig', img: 'EXA-08_S11_EN', cap: '“Interface texts” → “All texts”' },
    { t: 'callout', kind: 'important', html: 'Do not change system markers such as <code>&lt;br&gt;</code> inside texts: they control line breaks.' }
  ],
  related: ['languages']
}

);

/* UNVERIFIED LABELS:
   «Додати фото +» → “Add photo +” (“Add photo” is verified; “+” is the button icon as in the source);
   «Додати до фотобанку (N)» / «(2)» → “Add to the photo bank (N)” / “(2)” (“Add to the photo bank” is verified, counter as in the source);
   «Фотобанк» → “Photo bank” (per BRIEF; the platform also uses “Photobank” in “Photobank editing”);
   «Відеобанк» → “Video bank”;
   «Більше деталей» → “Learn more” (site button text; «Детальніше» → “More details” is seen on the EN demo site);
   «Бази даних · На сайті» → “Databases · On the site” (the EN audit text shows the module group as “Бази даних · On the site”);
   «Eng, Укр, De» (language tabs in “Edit interface text”) → kept as in the source, EN interface not checked;
   «В адмінпанелі» → “In the admin panel” (literal filter value from ui_labels_ua_en.json);
   «komanda-ofis.jpg» → “team-office.jpg”, «Команда компанії в офісі» → “Company team in the office”, «Наша команда» → “Our team” (example texts). */

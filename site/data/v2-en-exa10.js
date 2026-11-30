/* EXA-10 "Databases" — EN v2.0 (30.11.2026), translated from UA v2.x. */
HC.en.articles.push(

{ slug: 'databases', cat: 'databases', level: 2,
  title: 'What databases and cards are',
  source: 'EXA-10 v2.0 · topic 01',
  lead: 'News, projects, employees — these are cards in databases.',
  outcome: 'You will know how a database, a card, a page and an announcement block are connected.',
  blocks: [
    { t: 'p', html: 'A <b>database</b> is a set of materials of the same kind, for example news (the “News” database) or projects (“Projects”). Each material is a <b>card</b>: a title, a date, a photo, a short description, tags and its own page with content.' },
    { t: 'table', head: ['What', 'Where', 'Section'], rows: [
      ['List of databases', '“Menu” → “Databases”', 'this topic'],
      ['Database cards', 'Click a database', '[[db-cards|Cards]]'],
      ['Card fields', 'Hover over a database → “Edit”', '[[db-fields|Fields]]'],
      ['Where cards are shown', 'The page linked to the database, and announcement blocks', '[[db-sections|Linking]], [[announce-blocks|Announcement blocks]]']
    ] },
    { t: 'fig', img: 'EXA-10_S01_EN', cap: '“Databases”: the list of databases' },
    { t: 'h2', id: 'create', text: 'How to create a database' },
    { t: 'steps', items: [
      { html: 'Click “Add database +”, in the “Create database” window enter the “Name” and click “Save”.', img: 'EXA-10_S02_EN', cap: 'The “Create database” window' },
      { html: 'The new database appears in the list. Set up its fields (next topic).' }
    ] },
    { t: 'callout', kind: 'note', html: 'New databases are usually created by the project administrator together with the developers: the database determines how the cards will look on the site.' }
  ],
  related: ['db-cards', 'db-fields']
},

{ slug: 'db-fields', cat: 'databases', level: 3,
  title: 'Category fields: what a card contains',
  source: 'EXA-10 v2.0 · topic 02',
  lead: 'You choose which fields you will fill in for the cards of a database.',
  outcome: 'The database cards will have only the fields you need.',
  blocks: [
    { t: 'steps', items: [
      { html: 'In “Databases”, hover over a database and click “Edit”. “Editing the database” opens.', img: 'EXA-10_S03_EN', cap: '“Editing the database”: “Name” and “Category fields”' },
      { html: 'In “Category fields”, check the fields you will fill in for the cards and click “Save”.' }
    ] },
    { t: 'table', head: ['Field', 'What it is'], rows: [
      ['“Slug”', 'The address of the card page. Required — it cannot be turned off.'],
      ['“Title”', 'The card name. Required.'],
      ['“Publication datetime”', 'The date shown on the card (for example, “26 November, 2026”).'],
      ['“Image”', 'The card photo (in the announcement and on the page).'],
      ['“Short description”', 'The teaser text under the title.'],
      ['“Main”, “Footer”, “Social networks”', 'Additional parts of the card. Their exact purpose depends on your site design — check with your project manager.'],
      ['“Tags”', 'Labels for grouping cards (topic [[tags|“Tags”]]).']
    ] },
    { t: 'callout', kind: 'note', html: 'The trash can button at the top of “Editing the database” deletes the database. Delete a database only together with the project administrator.' }
  ],
  related: ['db-cards', 'tags']
},

{ slug: 'db-cards', cat: 'databases', level: 1,
  title: 'Cards: add, enable, edit',
  source: 'EXA-10 v2.0 · topic 03',
  lead: 'A new news item is a new card in the “News” database.',
  outcome: 'A new card with your title, date, photo and text will appear on the site.',
  blocks: [
    { t: 'h2', id: 'add', text: 'Add a card' },
    { t: 'steps', items: [
      { html: 'Open “Menu” → “Databases” and click the database. Check the language tab at the top right (EN · UA · DE): the database opens in the first language of the site.', img: 'EXA-10_S04_EN', cap: 'A database with language tabs and the “Add” button' },
      { html: 'Click “Add +”. In the “Create card” window, enter the “Name” for each language and click “Save”.', img: 'EXA-10_S05_EN', cap: 'The “Create card” window' },
      { html: 'The card appears in the database faded — it is still disabled and contains sample text and a sample photo.' }
    ] },
    { t: 'h2', id: 'buttons', text: 'Card buttons' },
    { t: 'p', html: 'Hover over a card — the “Card” label appears. Click the label: the card buttons appear on the left.' },
    { t: 'fig', img: 'EXA-10_S06_EN', cap: 'Database card buttons' },
    { t: 'table', head: ['Button', 'What it does'], rows: [
      ['👁 “Enable” / “Disable”', 'Shows or hides the card on the site.'],
      ['✎ “Edit content”', 'Opens the card page for editing.'],
      ['📎 “Link to site sections”', 'Selects the site sections where the card is shown, and the main section.'],
      ['🗑 “Delete”', 'Deletes the card.']
    ] },
    { t: 'h2', id: 'edit', text: 'Fill in the card' },
    { t: 'steps', items: [
      { html: 'Click ✎ “Edit content”. The card page opens just like a regular page: the “Item” part at the top (date, title, photo), and zones with blocks below.', img: 'EXA-10_S07_EN', cap: 'Card page: “Item” and zones' },
      { html: 'Change the title, text and photo by clicking, as on a regular page (EXA-04). To change the date, click it — a calendar with time opens.', img: 'EXA-10_S08_EN', cap: 'Publication date calendar' },
      { html: 'Go back to the database (the path at the top: “Databases / database name”) and enable the card with the eye icon.' }
    ] },
    { t: 'callout', kind: 'important', html: 'Fill in the card in every language: switch the EN · UA · DE tabs on the card page.' }
  ],
  related: ['db-sections', 'announce-blocks']
},

{ slug: 'db-sections', cat: 'databases', level: 2,
  title: 'Linking to sections: where a card is shown',
  source: 'EXA-10 v2.0 · topic 04',
  lead: 'A card is shown in the site section that the database is linked to.',
  outcome: 'The card will appear in the right section of the site.',
  blocks: [
    { t: 'p', html: 'For cards to appear on the site, the database must be connected to a section (page): in “Sitemap”, use the 📎 “Connecting to a database” button next to the page (for example, “News” — the “News” database). Only one database can be linked within one branch of the page tree.' },
    { t: 'steps', items: [
      { html: 'In the database, hover over a card, click the “Card” label and click 📎 “Link to site sections”. The “Choose a category” window opens.' },
      { html: 'Check the sections where the material should be displayed and select the “Main section” (star). Click the checkmark.', img: 'EXA-10_S09_EN', cap: '“Choose a category”: the “News” section is the main one' }
    ] },
    { t: 'callout', kind: 'note', html: 'If the database is not yet linked to any section, the window shows the message: “To display the tree, the database must be linked to a website section.” The project administrator sets up the link in “Sitemap”.' },
    { t: 'fig', img: 'EXA-10_S10_EN', cap: 'Message for a database with no linked section' }
  ],
  related: ['db-cards', 'sitemap']
},

{ slug: 'tags', cat: 'databases', level: 2,
  title: 'Tags',
  source: 'EXA-10 v2.0 · topic 05',
  lead: 'Labels used to group and filter cards.',
  outcome: 'You will create a tag and know where it is used.',
  blocks: [
    { t: 'p', html: '<b>Tags</b> are labels for cards, for example “Events” or “Case studies”. An announcement block can show only cards with a certain tag (the “Connecting to a database” window → “Tags”).' },
    { t: 'steps', items: [
      { html: 'Open “Menu” → “Tags” and click “Add tag”.' },
      { html: 'In the “Create tag” window, enter the “Title” for each language (EN, UA, DE) and click the checkmark.', img: 'EXA-10_S11_EN', cap: 'The “Create tag” window' },
      { html: 'The tag appears in the list.', img: 'EXA-10_S12_EN', cap: 'List of tags' }
    ] },
    { t: 'callout', kind: 'note', html: 'In the list, tags are shown in the first language of the site. Search — “Search tags...”, sorting — “By name” or “By date of creation”.' }
  ],
  related: ['announce-blocks', 'db-fields']
}

);
/* UNVERIFIED LABELS: «Додати базу +» → “Add database +” (button “Add database” verified; “+” icon as in UA); «Додати +» → “Add +” (“Add” verified); «Короткий опис» → “Short description” (not in the labels file); «Зображення» (card field) → “Image” (dbi_photo_warehouse; field-list label not confirmed); «Основна» → “Main”, «Підвал» → “Footer” (zone labels; card field labels not confirmed); «26 листопад, 2026» → “26 November, 2026” (EN date format not checked); «Бази даних / назва бази» → “Databases / database name” (breadcrumb; menu shows “Databases”, page title key shows “DataBases”); «Назва» in “Create card” → “Name” (several variants: Name / Title); «Назва» in “Create tag” → “Title” (content_tags.tag_title); «Кейси» → “Case studies” (example tag, site text); «Події» → “Events” (per brief); «News», «Projects» kept as database names. */

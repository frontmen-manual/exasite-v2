/* EXA-02 "Site structure" — EN v2.0 (30.11.2026), translated from UA v2.x. */
HC.en.articles.push(

{ slug: 'structure-overview', cat: 'structure', level: 2,
  title: 'Site structure: the page tree',
  source: 'EXA-02 v2.0 · topic 01',
  lead: 'All site pages are gathered in one tree — for each language.',
  outcome: 'You will know where to view all pages and where they are created and set up.',
  blocks: [
    { t: 'p', html: 'The site structure is the list of all its pages and how they are nested. For example, the “Main” page contains “About us”, “News”, “Projects”, “FAQ” and “Contacts”. Each site language has its own version of every page, with its own title and address.' },
    { t: 'p', html: 'You can work with the structure in two places:' },
    { t: 'table', head: ['Where', 'What it is for'], rows: [
      ['“Site structure” (button at the top)', 'Quickly find and open a page. The EN · UA · DE language tabs switch the language of the list.'],
      ['“Sitemap” (“Site structure” → “Edit”)', 'Create, turn on, set up, reorder and delete pages, add languages.']
    ] },
    { t: 'fig', img: 'EXA-02_S01_EN', cap: '“Site structure”: the page list in the selected language and the “Edit” link' }
  ],
  related: ['sitemap', 'create-page']
},

{ slug: 'sitemap', cat: 'structure', level: 2,
  title: 'The “Sitemap” screen',
  source: 'EXA-02 v2.0 · topic 02',
  lead: 'All pages in all languages — in one table.',
  outcome: 'You will open the “Sitemap” and know what each button next to a page means.',
  blocks: [
    { t: 'steps', items: [
      { html: 'Click “Site structure”, then “Edit”. The “Sitemap” screen opens.' },
      { html: 'Pages are shown in language columns: EN, UA, DE. Each row is the same page in different languages.', img: 'EXA-02_S02_EN', cap: '“Sitemap”: pages in language columns' }
    ] },
    { t: 'h2', id: 'actions', text: 'Buttons next to a page' },
    { t: 'p', html: 'Hover over a page title. A frame with the “Item” label appears around it, and a vertical panel of buttons appears on the left.' },
    { t: 'fig', img: 'EXA-02_S03_EN', cap: 'The action panel next to the “Main” page' },
    { t: 'table', head: ['Button', 'What it does'], rows: [
      ['⠿ “Drag to change order”', 'Hold and drag to change the order of pages.'],
      ['+ “Add subsection”', 'Creates a new page inside this one (a child page).'],
      ['👁 Eye', 'Turns the page on or off in this language. A gray title and a closed eye mean the page is inactive, and visitors don’t see it.'],
      ['✎ “Edit page”', 'Opens the page settings: titles, aliases, activity, display locations (EXA-03).'],
      ['📎 “Connecting to a database”', 'Links a database to the page so that cards are shown on it (EXA-10). If another database is already linked in this branch, the tooltip says: “Connection not possible: Another database is already linked in the partition tree.”'],
      ['🗑 “Delete”', 'Deletes the page.']
    ] },
    { t: 'p', html: 'Clicking the page title itself opens that page in the workspace.' },
    { t: 'callout', kind: 'tip', html: 'The “Add language” button on this screen adds a new site language. This affects the whole site, so it is usually done by the project administrator (EXA-07).' }
  ],
  related: ['create-page', 'page-settings']
},

{ slug: 'create-page', cat: 'structure', level: 2,
  title: 'How to create a new page',
  source: 'EXA-02 v2.0 · topic 03',
  lead: 'A new page is created in the “Sitemap” with the “+” button.',
  outcome: 'A new page will appear in the “Sitemap” in all languages (inactive for now).',
  blocks: [
    { t: 'steps', items: [
      { html: 'Open the “Sitemap” and hover over the page that the new one will go inside. For a top-level page, hover over “Main”.' },
      { html: 'Click “+” (“Add subsection”). The “Create section” window opens with title fields for each language.', img: 'EXA-02_S04_EN', cap: 'The “Create section” window' },
      { html: 'Fill in “Title page” for each language: “(English)”, “(Українська)”, “(Deutsch)”.', img: 'EXA-02_S05_EN', cap: 'The titles of the new page in three languages' },
      { html: 'Click the check mark button (“Create”). The new page appears at the end of the list. Its title is gray and the eye is closed — the page is not active yet.', img: 'EXA-02_S06_EN', cap: 'The new page in the “Sitemap”: a gray title means the page is inactive' }
    ] },
    { t: 'example', html: 'For example, the image above shows a new page “Our services” (UA — “Наші послуги”, DE — “Unsere Leistungen”). The platform created the address /en/our-services/ from the English title on its own.' },
    { t: 'h2', id: 'next', text: 'What next' },
    { t: 'list', items: [
      'Set up the page and turn on the languages you need — the ✎ button (“Edit page”, EXA-03).',
      'Fill the page with content: open it and click “Create zone” (EXA-04).',
      'Check the result in visitor view (EXA-12).'
    ] },
    { t: 'callout', kind: 'important', html: 'A new page stays inactive until you turn it on. This way you can calmly fill it with content before showing it to visitors.' }
  ],
  related: ['page-settings', 'create-zone']
},

{ slug: 'page-order-delete', cat: 'structure', level: 2,
  title: 'Page order and deleting pages',
  source: 'EXA-02 v2.0 · topic 04',
  lead: 'Dragging and the trash can in the action panel.',
  outcome: 'You will change the order of pages or delete one you no longer need.',
  blocks: [
    { t: 'h2', id: 'order', text: 'How to change the order' },
    { t: 'p', html: 'In the “Sitemap”, hover over a page, hold down the ⠿ button (“Drag to change order”) and drag the page up or down. The order of pages in the “Sitemap” also sets the order of items in the site menu (check the result on the site).' },
    { t: 'h2', id: 'delete', text: 'How to delete a page' },
    { t: 'p', html: 'Hover over the page and click 🗑 “Delete”. You can also delete a page in the “Edit page” form — with the trash can button in the top right corner.' },
    { t: 'callout', kind: 'important', html: 'If a page is not needed for a while, it is better to turn it off (the eye) than to delete it: a disabled page keeps all its content. If a page has been deleted but links still lead to it, add a redirect (EXA-09).' }
  ],
  related: ['page-settings', 'page-urls']
}

);

/* UNVERIFIED LABELS: «Головна» → “Main”, «Про нас» → “About us”, «Проєкти» → “Projects”, «Контакти» → “Contacts” (site texts per brief); «(English)» / «(Українська)» / «(Deutsch)» kept as language self-names (not in label file); «Item» kept as is (label not in file). Note: «Назва сторінки» → “Title page” is the exact label from the file. */

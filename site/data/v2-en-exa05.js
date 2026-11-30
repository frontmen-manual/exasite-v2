/* EXA-05 "Grid, spacing and responsive layout" — EN v2.0 (30.11.2026), translated from UA v2.0. */
HC.en.articles.push(

{ slug: 'grid', cat: 'grid', level: 2,
  title: 'Page grid',
  source: 'EXA-05 v2.0 · topic 01',
  lead: 'An invisible grid of columns that blocks are aligned to.',
  outcome: 'You will see the grid and understand how a block’s width depends on the columns.',
  blocks: [
    { t: 'p', html: 'The <b>grid</b> divides the site width into equal columns: 24 on Desktop and 4 on Mobile. Each block takes up a range of columns, from its left border to its right border. This way, blocks line up the same way on every page.' },
    { t: 'steps', items: [
      { html: 'In the left panel, turn on the “Grid” switch. Numbered columns 1…24 appear over the page.', img: 'EXA-05_S01_EN', cap: '“Grid” turned on: columns 1–24' },
      { html: 'Compare the edges of the blocks with the columns. Turn “Grid” off when you are done. Visitors never see the grid.' }
    ] }
  ],
  related: ['block-label', 'spacing']
},

{ slug: 'block-label', cat: 'grid', level: 2,
  title: 'How to read a block label',
  source: 'EXA-05 v2.0 · topic 02',
  lead: '“Base blocks · CL: 1 · CR: 24 · L: 0 · T: 0 · R: 0 · B: 100 · Configuration”.',
  outcome: 'You will see a block’s spacing at a glance.',
  blocks: [
    { t: 'p', html: 'When you hover over a block, a blue label appears above it. It briefly shows how the block is placed on the grid and what spacing it has.' },
    { t: 'fig', img: 'EXA-05_S02_EN', cap: 'Block label above the first block of the main page' },
    { t: 'table', head: ['Label', 'What it means'], rows: [
      ['Base blocks / Announcement blocks', 'The block category.'],
      ['CL', 'Left border: the grid column where the block starts.'],
      ['CR', 'Right border: the grid column where the block ends (24 on Desktop or 4 on Mobile means full width).'],
      ['L', 'Left offset, px.'],
      ['T', 'Top spacing, px.'],
      ['R', 'Right offset, px.'],
      ['B', 'Bottom spacing, px.'],
      ['Configuration / Own', '“Configuration” means the standard spacing from the site settings (“Auto” mode). “Own” means you set the spacing manually (“Manual” mode).']
    ] },
    { t: 'callout', kind: 'note', html: 'On some blocks the label ends with the word “Schema” (for example, on the first block of the main page). This is a technical marker of the block’s design; it does not affect your work with texts, photos or spacing.' }
  ],
  related: ['spacing', 'grid']
},

{ slug: 'spacing', cat: 'grid', level: 2,
  title: 'Block spacing: “Auto” and “Manual”',
  source: 'EXA-05 v2.0 · topic 03',
  lead: 'Spacing is usually set automatically. If needed, you can change it for a single block.',
  outcome: 'You will change the space below a block or its borders.',
  blocks: [
    { t: 'p', html: '<b>Spacing</b> is the empty space around a block: above, below and on the sides. It separates blocks from each other. In “Auto” mode, a block uses the site’s standard spacing; in “Manual” mode, it uses your values.' },
    { t: 'steps', items: [
      { html: 'Select the block and click ⚙ “Settings”. The “Spacing” section shows the “Auto / Manual” switch, “Left border”, “Right border” and the spacing diagram.', img: 'EXA-05_S03_EN', cap: '“Spacing” in “Auto” mode' },
      { html: 'Click “Manual”. The block label changes from “Configuration” to “Own”.', img: 'EXA-05_S04_EN', cap: '“Manual” mode' },
      { html: 'Click a number on the diagram (top, bottom, left, right), enter a new value in pixels (0–1000) and press Tab or click outside the field. The change is saved immediately.', img: 'EXA-05_S05_EN', cap: 'Bottom spacing changed to 40 px' },
      { html: 'Reload the page and check the label: “B: 40 · Own”.' }
    ] },
    { t: 'table', head: ['Field', 'What it changes'], rows: [
      ['“Left border”, “Right border”', 'The grid columns the block sits between. 1 and 24 mean the full width of the site.'],
      ['“Top padding”, “Bottom padding”', 'Empty space above and below the block, px.'],
      ['“Left, offset”, “Right, offset”', 'An extra shift from the left or right border, px.']
    ] },
    { t: 'callout', kind: 'tip', html: 'To return to the standard spacing, select “Auto” again.' },
    { t: 'callout', kind: 'note', html: 'The same “Spacing” settings are available in “Zone settings”; there they apply to the whole zone.' }
  ],
  related: ['mobile-spacing', 'block-label']
},

{ slug: 'mobile-spacing', cat: 'grid', level: 2,
  title: 'Spacing for smartphones',
  source: 'EXA-05 v2.0 · topic 04',
  lead: 'Desktop and Mobile have separate spacing.',
  outcome: 'You will set spacing for the Mobile view without changing Desktop.',
  blocks: [
    { t: 'p', html: 'On a smartphone, the gaps between blocks are usually smaller than on a computer. That is why spacing for Mobile is set separately.' },
    { t: 'steps', items: [
      { html: 'In the left panel, switch to the smartphone view (Mobile).' },
      { html: 'Select the block and open ⚙ “Settings” → “Spacing”. The values here apply only to Mobile: for example, right border “4” (the Mobile grid has 4 columns), “T: 24” and “B: 48”.', img: 'EXA-05_S06_EN', cap: 'Mobile view: the block has 24 px top spacing and 48 px bottom spacing' },
      { html: 'Change the values the same way as for Desktop and check the result.' }
    ] },
    { t: 'example', html: 'For example, the “Interface Development” block on the “Vacancies” page has 40 and 80 px spacing on Desktop and 24 and 48 px on Mobile. Changing one does not affect the other.' }
  ],
  related: ['desktop-mobile', 'spacing']
},

{ slug: 'spacing-settings', cat: 'grid', level: 3,
  title: 'Spacing settings for the whole site',
  source: 'EXA-05 v2.0 · topic 05',
  lead: 'Standard block spacing is in “Menu” → “Spacing settings”.',
  outcome: 'You will know where the values for “Auto” mode are set.',
  blocks: [
    { t: 'p', html: '“Auto” mode takes its values from the shared “Spacing settings” screen. Changes here affect the whole site, so they are usually made by the project administrator together with the designer.' },
    { t: 'p', html: 'In “Menu” → “Spacing settings”, “Block spacing” is set separately for “Micro blocks”, “Base blocks” and “Announcement blocks”: “Top”, “Bottom”, “Left border”, “Right border”, “Left, offset”, “Right, offset” — for “Desktop” and “Mobile”.' },
    { t: 'fig', img: 'EXA-05_S07_EN', cap: '“Spacing settings”' },
    { t: 'callout', kind: 'important', html: 'Do not change these values unless you need to: they change the spacing on every page where blocks are in “Auto” mode.' }
  ],
  related: ['spacing', 'users-roles']
}

);

/* UNVERIFIED LABELS:
   «Авто / Вручну» → “Auto / Manual” (combined from verified “Auto” and “Manual”);
   «Н: 40 · Свої» → “B: 40 · Own”, «В: 24» → “T: 24”, «Н: 48» → “B: 48” (abbreviations confirmed by the EN block label in screenshots/audit/A001_UI-EN_Home_Edit_Mode.txt, values from the source);
   «Базові блоки» → “Base blocks” (per BRIEF; seen in EN audit text, not in ui_labels_ua_en.json);
   «Відступ зверху», «Відступ знизу» → “Top padding”, “Bottom padding” (JSON also has “Padding top” / “Padding bottom” for zones);
   «Креативні рішення для бізнесу» → “Creative business solutions”, «Вакансії» → “Vacancies” (demo site texts per BRIEF). */

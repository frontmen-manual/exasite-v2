/* EXA-04 "Page builder" — EN v2.0 (30.11.2026), translated from UA v2.x. */
HC.en.articles.push(

{ slug: 'builder-basics', cat: 'builder', level: 2,
  title: 'How a page is filled with content',
  source: 'EXA-04 v2.0 · introduction',
  lead: 'First a zone, then blocks inside it, then text and photos in the blocks.',
  outcome: 'You will know the order of work in the page builder and where to find each action.',
  blocks: [
    { t: 'p', html: 'The page builder is a set of actions right on the page: add a zone, add blocks to it, fill them with text and photos, arrange them. There is no separate “builder mode” to turn on: everything happens in the workspace.' },
    { t: 'table', head: ['Step', 'What you do', 'Topic'], rows: [
      ['1', 'Create a zone (number of columns and theme)', '[[create-zone|Creating a zone]]'],
      ['2', 'Add blocks from the “Modules” library', '[[modules-library|The “Modules” library]]'],
      ['3', 'Enable the block and fill in texts and photos', '[[block-select|Selecting and enabling a block]], [[text-editing|Texts]], [[block-images|Images]]'],
      ['4', 'Arrange blocks and delete what you don’t need', '[[block-order|Order and deleting]]'],
      ['5', 'Check the result', 'EXA-12']
    ] },
    { t: 'callout', kind: 'important', title: 'Saving', html: 'Changes to texts, photos and block settings are saved automatically — there is no “Save” button on the page. Just leave the field (click outside it).' },
    { t: 'callout', kind: 'tip', html: 'To practice safely, create a separate inactive page (EXA-02) — visitors don’t see it.' }
  ],
  related: ['create-zone', 'modules-library']
},

{ slug: 'create-zone', cat: 'builder', level: 2,
  title: 'How to create a zone',
  source: 'EXA-04 v2.0 · topic 01',
  lead: 'A zone is an area of the page where blocks live.',
  outcome: 'An empty zone with the “Add block” button will appear on the page.',
  blocks: [
    { t: 'p', html: 'A <b>zone</b> sets the frame of a page section: how many columns it has and which theme (background). You can’t add a block without a zone.' },
    { t: 'steps', items: [
      { html: 'Open the page. On a new page there is a “Create zone +” button in the middle. On a page that already has zones, hover over a zone and click “+” (“Add zone”) on the left, above or below it.', img: 'EXA-04_S01_EN', cap: 'A new page with the “Create zone” button' },
      { html: 'In the “Create zone” window, under “Number of columns”, choose “One”, “Two” or “Three”.', img: 'EXA-04_S02_EN', cap: 'The “Create zone” window: number of columns' },
      { html: '“Theme” appears under the columns. Choose “Transparent” (the zone stays within the site width) or “Transparent full screen” (the zone spans the full window width) and click the check mark button (“Add”).', img: 'EXA-04_S03_EN', cap: 'Choosing the theme and the “Cancel” / “Add” buttons' },
      { html: 'The zone appears on the page, and “Zone 1” appears in the left panel. Hover over it: the “Add block +” button, the zone strip on the left and “+” for new zones appear.', img: 'EXA-04_S04_EN', cap: 'An empty zone: the “Add block” button and the zone strip' }
    ] },
    { t: 'table', head: ['Columns', 'When to choose'], rows: [
      ['One', 'Most sections: a heading, text, text with a photo, a gallery.'],
      ['Two', 'Two independent parts side by side.'],
      ['Three', 'Three equal short parts: benefits, contacts.']
    ] },
    { t: 'callout', kind: 'note', html: 'Lower in the “Create zone” window there are “Saved zones” — ready-made zones you saved earlier. Clicking a saved zone adds a copy of it right away (EXA-06).' }
  ],
  related: ['zone-actions', 'modules-library']
},

{ slug: 'zone-actions', cat: 'builder', level: 2,
  title: 'Zone actions: settings, theme, order, deleting',
  source: 'EXA-04 v2.0 · topic 02',
  lead: 'The “Zone N” strip to the left of a zone appears when you hover over it.',
  outcome: 'You will change a zone’s theme, order or visibility, or delete it.',
  blocks: [
    { t: 'p', html: 'Hover over a zone. A strip with the zone name (“Zone 1”) and buttons appears on the left.' },
    { t: 'table', head: ['Button', 'What it does'], rows: [
      ['⚙ “Zone settings”', 'Opens the panel: “Disable”, “Save as snapshot”, “Delete”, “Spacing”.'],
      ['◐ “Edit theme”', 'Changes the theme: “Transparent” or “Transparent full screen”.'],
      ['↑ “Move zone up” / ↓ “Move zone down”', 'Moves the zone up or down. For the first / last zone the button is inactive (“Cannot move up”).'],
      ['+ “Add zone”', 'Creates a new zone above or below the current one.']
    ] },
    { t: 'fig', img: 'EXA-04_S23_EN', cap: 'The “Zone settings” panel: “Settings” (disable, save as snapshot, delete) and “Spacing”' },
    { t: 'fig', img: 'EXA-04_S24_EN', cap: 'The “Edit theme” window' },
    { t: 'h2', id: 'delete', text: 'Deleting a zone' },
    { t: 'p', html: 'In “Zone settings”, click 🗑. The platform asks for confirmation: “Delete zone? All blocks in this zone will be deleted and cannot be restored. Continue deleting?” Click “Delete” or “Cancel”.' },
    { t: 'fig', img: 'EXA-04_S25_EN', cap: 'Confirming zone deletion' },
    { t: 'callout', kind: 'important', html: 'A deleted zone cannot be restored. If you might need the zone later, save it as a snapshot first (EXA-06) or simply disable it.' }
  ],
  related: ['snapshots', 'spacing']
},

{ slug: 'modules-library', cat: 'builder', level: 2,
  title: 'The “Modules” library: types of blocks',
  source: 'EXA-04 v2.0 · topic 03',
  lead: 'The “Add block” button opens the “Modules” window with all the blocks of your site.',
  outcome: 'You will know the block categories and how to choose the one you need.',
  blocks: [
    { t: 'p', html: 'On the left of the “Modules” window are the categories with the number of blocks; on the right are block cards with thumbnails. The set of blocks depends on your project; below is an example from the demo site.' },
    { t: 'fig', img: 'EXA-04_S05_EN', cap: 'The “Modules” window: “Micro blocks”' },
    { t: 'table', head: ['Category', 'What’s inside', 'Examples'], rows: [
      ['“Micro blocks”', 'The simplest blocks with one or two elements.', 'Title, Button, Text or List, Gap (empty spacing), “WYSIWYG”, Text 2 Columns, Text 3 Columns, Quote, Quote + Title, Image fit size, Image real size'],
      ['“Base blocks”', 'Ready-made, more complex blocks styled for your site.', 'Tags, Text + Image (left / right), Gallery 3 images, Hero + Text on it, Hero + Text above, Contacts, Contacts + Map, FAQ, Code'],
      ['“Announcement blocks”', 'Show cards from a database (news, projects).', '3-column, 4-column'],
      ['“Search blocks”', 'Site search results.', 'default'],
      ['“Snapshots”', 'Blocks you have saved for reuse.', 'Your snapshots (EXA-06)']
    ] },
    { t: 'gallery', items: [
      { img: 'EXA-04_S06_EN', cap: '“Base blocks”' },
      { img: 'EXA-04_S07_EN', cap: '“Announcement blocks”' }
    ] },
    { t: 'callout', kind: 'note', html: '“WYSIWYG” is just the name of a micro block for free-form formatted text. Blocks are added from the “Modules” library and arranged with buttons.' },
    { t: 'callout', kind: 'tip', html: 'On a selected card, a template ⚙ “Settings” button with the “Own indentation settings” item may appear. These are general template settings for the whole site — don’t change them unless you need to.' }
  ],
  related: ['add-block', 'snapshots']
},

{ slug: 'add-block', cat: 'builder', level: 2,
  title: 'How to add a block',
  source: 'EXA-04 v2.0 · topic 04',
  lead: 'Two ways: through the “Modules” library and with quick buttons.',
  outcome: 'A new block will appear in the zone (disabled for now).',
  blocks: [
    { t: 'h2', id: 'library', text: 'Through the “Modules” library' },
    { t: 'steps', items: [
      { html: 'Click “Add block +” in an empty zone or in the panel under the selected block.' },
      { html: 'Choose a category and click a block card, for example “Base blocks” → “Text + Image (left)”. The card is highlighted in orange.', img: 'EXA-04_S09_EN', cap: 'The “Text + Image (left)” block is selected' },
      { html: 'Click the check mark button. The block appears in the zone with sample text and a photo. It is faded — a new block is added <b>disabled</b>.', img: 'EXA-04_S10_EN', cap: 'A new block in the zone: faded because it is still disabled' }
    ] },
    { t: 'h2', id: 'quick', text: 'Quick micro block buttons' },
    { t: 'p', html: 'When a block is selected, a panel appears under it: “Add block · ttl · txt · gap · quo · img”. The buttons quickly add a micro block under the selected block: ttl — Title (heading), txt — Text or List (text or a list), gap — Gap (empty spacing), quo — Quote (quotation), img — Image real size (image).' },
    { t: 'fig', img: 'EXA-04_S19_EN', cap: 'A selected block and the quick-add panel below it' },
    { t: 'callout', kind: 'important', html: 'Visitors don’t see a new block until you enable it. How to do this is in the [[block-select|“Selecting and enabling a block”]] topic.' }
  ],
  related: ['block-select', 'modules-library']
},

{ slug: 'block-select', cat: 'builder', level: 2,
  title: 'Selecting a block, enabling it and its settings',
  source: 'EXA-04 v2.0 · topic 05',
  lead: 'Click an empty spot in the block — its buttons will appear.',
  outcome: 'You will enable a block and open its settings.',
  blocks: [
    { t: 'steps', items: [
      { html: 'Click an empty part of the block (not the text and not the photo). A blue frame and a label appear around the block, three buttons on the left and order arrows on the right.', img: 'EXA-04_S11_EN', cap: 'A selected block: ⚙ “Settings”, the “Enable” eye, 🗑 “Delete”' },
      { html: 'Click the “Enable” eye. The block becomes bright — visitors can see it now. The button changes to “Disable”.', img: 'EXA-04_S12_EN', cap: 'The block is enabled' }
    ] },
    { t: 'table', head: ['Button', 'What it does'], rows: [
      ['⚙ “Settings”', 'Opens the block panel: “Disable”, “Save as snapshot”, “Spacing” (Auto / Manual, boundaries, spacing in px).'],
      ['👁 “Enable” / “Disable”', 'Shows or hides the block for visitors. A disabled block keeps its content.'],
      ['🗑 “Delete”', 'Deletes the block (with confirmation).'],
      ['↑ “Move Up” / ↓ “Move Down”', 'To the right of the block — change the order of blocks in the zone.']
    ] },
    { t: 'fig', img: 'EXA-04_S20_EN', cap: 'The block “Settings” panel' },
    { t: 'callout', kind: 'tip', html: 'If a block consists only of text (for example, the Title micro block), clicking it starts text editing — this is normal. The block buttons also appear on the left. To select such a block without editing, click to the right of the text, in an empty spot.' },
    { t: 'p', html: 'How to set up block spacing is explained in the [[spacing|“Grid, spacing & responsiveness”]] chapter.' }
  ],
  related: ['text-editing', 'spacing']
},

{ slug: 'text-editing', cat: 'builder', level: 1,
  title: 'Editing text in a block',
  source: 'EXA-04 v2.0 · topic 06',
  lead: 'Click the text → change it → click outside the field. Done.',
  outcome: 'The text in the block will change and stay after a reload.',
  blocks: [
    { t: 'steps', items: [
      { html: 'Click the text in the block. A thin frame appears around it, and a formatting panel appears on the right.', img: 'EXA-04_S13_EN', cap: 'Editing a heading: “Alignment” and “Text style”' },
      { html: 'Select the text (Ctrl+A selects all text in the field) and type the new one.' },
      { html: 'Click outside the field. The change is saved automatically.' },
      { html: 'Reload the page to make sure the text has been saved.', img: 'EXA-04_S15_EN', cap: 'The new heading “Website development” after saving' }
    ] },
    { t: 'h2', id: 'format', text: 'Formatting' },
    { t: 'table', head: ['For', 'What the panel has'], rows: [
      ['Heading', '“Alignment” (Left, Center, Right) and “Text style” (Heading 1…Heading 6 — from largest to smallest).'],
      ['Text paragraph', '“Alignment” and “Format”: None (plain text), Not numbered (bulleted list), Numbered (numbered list).']
    ] },
    { t: 'fig', img: 'EXA-04_S14_EN', cap: 'The paragraph panel: “Alignment” and “Format”' },
    { t: 'callout', kind: 'tip', html: 'For a correct page structure, use Heading 1 only for the main page heading, and Heading 2 and lower for section headings.' },
    { t: 'callout', kind: 'note', html: 'The panel has no bold, italics or links inside the text. For emphasis, use a subheading (Heading 2–3); to link to another page, use a [[edit-button|button]]. Paste text from Word or Google Docs without formatting — with Ctrl+Shift+V.' }
  ],
  related: ['block-images', 'edit-text']
},

{ slug: 'block-images', cat: 'builder', level: 1,
  title: 'Images in a block',
  source: 'EXA-04 v2.0 · topic 07',
  lead: 'Photos for blocks come from the photo bank; you can set a separate photo for smartphones.',
  outcome: 'A new photo will appear in the block.',
  blocks: [
    { t: 'steps', items: [
      { html: 'Click the photo in the block. The “Image” window opens: “Main image” and “Mobile image” on the left, “Photo bank” with photo sizes on the right.', img: 'EXA-04_S16_EN', cap: 'The “Image” window' },
      { html: 'Leave “Main image” selected and click a photo in the photo bank. It appears on the left as the main image.', img: 'EXA-04_S17_EN', cap: 'A photo from the photo bank is selected' },
      { html: 'Click the check mark. The photo in the block changes.', img: 'EXA-04_S18_EN', cap: 'The block with the new photo' }
    ] },
    { t: 'p', html: 'To set a separate photo for smartphones, click “Mobile image” in the window and choose another photo.' },
    { t: 'callout', kind: 'tip', html: 'Don’t have the photo you need? Click “Upload new” right in the window, or upload several photos at once through “Menu” → “Photo bank” (EXA-08).' }
  ],
  related: ['photobank', 'text-editing']
},

{ slug: 'edit-button', cat: 'builder', level: 1,
  title: 'How to change a button’s text and link',
  source: 'EXA-04 v2.0 · button',
  lead: 'A button is a Button micro block: its text, address and how it opens are set in the “Editing a button” window.',
  outcome: 'A button with your text will appear on the page and lead to the right page.',
  blocks: [
    { t: 'p', html: 'A button takes a visitor to another page of your site or to another website. For example, a “Contact us” button under a service description opens the “Contacts” page. On the platform, a button is a separate Button micro block from the “Modules” library.' },
    { t: 'h2', id: 'add', text: 'How to add a button' },
    { t: 'steps', items: [
      { html: 'Select the block under which the button should appear (click an empty spot in the block) and click “Add block” in the panel under it.' },
      { html: 'In the “Modules” window, open “Micro blocks”, click the “Button” card and click the check mark button.', img: 'EXA-04_S30_EN', cap: '“Modules” → “Micro blocks” → the “Button” card' },
      { html: 'A button with the text “More details” appears under the selected block. It is faded: a new block is added disabled.', img: 'EXA-04_S31_EN', cap: 'A new Button micro block under the heading' }
    ] },
    { t: 'h2', id: 'edit', text: 'How to change the text and the link' },
    { t: 'steps', items: [
      { html: 'Click the button on the page. The “Editing a button” window opens.', img: 'EXA-04_S32_EN', cap: 'The “Editing a button” window and the options of the “Open link in…” field' },
      { html: 'In the “Button text:” field, enter the text — short and starting with a verb: “Contact us”, “Get a price”.' },
      { html: 'In the “Link URL:” field, enter where the button leads. For a page of your own site, use the address without the domain, for example <code>/en/contacts/</code>; for another website, use the full address with <code>https://</code>.' },
      { html: 'In the “Open link in…” field, choose “Current window” (usually for pages of your own site) or “New window” (for other websites).', img: 'EXA-04_S33_EN', cap: 'The filled-in window: text “Contact us”, address /en/contacts/' },
      { html: 'Click the check mark button. The new text appears on the button. The cross closes the window without saving changes.' }
    ] },
    { t: 'h2', id: 'enable', text: 'How to enable the button' },
    { t: 'p', html: 'Select the button block: click an empty spot to the right of the button (clicking the button itself opens the editing window). On the left, click the “Enable” eye — the button becomes bright, and visitors will see it.' },
    { t: 'fig', img: 'EXA-04_S34_EN', cap: 'The button block is selected and enabled' },
    { t: 'h2', id: 'check', text: 'How to check' },
    { t: 'p', html: 'Click “Open a new tab as a visitor” in the bottom right corner and click the button: the right page should open.' },
    { t: 'fig', img: 'EXA-04_S35_EN', cap: 'The “Contact us” button in visitor view' },
    { t: 'callout', kind: 'important', html: 'The button text and link are set separately for each language. Open the page in another language (“Site structure” → language tab) and change the button there — otherwise the other language will keep the default text and a link to the main page.' },
    { t: 'callout', kind: 'note', html: 'Button texts in announcement and database cards (“More details”, “Learn more”) are not a Button micro block. You change them in “Menu” → “Interface texts” ([[interface-texts|Interface texts]]).' }
  ],
  related: ['interface-texts', 'block-select', 'text-guide']
},

{ slug: 'block-order', cat: 'builder', level: 2,
  title: 'Block order and deleting blocks',
  source: 'EXA-04 v2.0 · topic 08',
  lead: 'Arrows to the right of the block and the trash can on the left.',
  outcome: 'The blocks will be in the right order, and the extra ones will be gone.',
  blocks: [
    { t: 'h2', id: 'order', text: 'How to change the order' },
    { t: 'steps', items: [
      { html: 'Select a block (click an empty spot in the block).' },
      { html: 'To the right of the block, click ↑ “Move Up” or ↓ “Move Down”.', img: 'EXA-04_S21_EN', cap: 'The “Move Up” button to the right of the selected block' },
      { html: 'The block moves. The thumbnails in the left panel change their order too.', img: 'EXA-04_S22_EN', cap: 'The Title micro block moved above the block with the photo' }
    ] },
    { t: 'h2', id: 'delete', text: 'How to delete a block' },
    { t: 'p', html: 'Select the block and click 🗑 “Delete”. The “Delete block?” window appears with the warning “Deletion will be applied to all languages!”. Click “Delete” or “Cancel”.' },
    { t: 'fig', img: 'EXA-04_S26_EN', cap: 'Confirming block deletion' },
    { t: 'callout', kind: 'important', html: 'A block is deleted in all language versions of the page. If you only need to remove a block temporarily, disable it.' }
  ],
  related: ['block-select', 'snapshots']
},

{ slug: 'announce-blocks', cat: 'builder', level: 2,
  title: 'Announcement blocks: cards from a database',
  source: 'EXA-04 v2.0 · topic 09',
  lead: 'An announcement block shows the latest news or projects from a database on its own.',
  outcome: 'You will set up which content an announcement block shows.',
  blocks: [
    { t: 'p', html: 'An <b>announcement block</b> shows cards from a database — for example, the three latest news items with a title, photo, date and a button to open them. When you add a new news item to the database, the block updates on its own (EXA-10).' },
    { t: 'h2', id: 'connect', text: 'Connecting a block to a database' },
    { t: 'steps', items: [
      { html: 'Add an announcement block (“Modules” → “Announcement blocks” → “3-column” or “4-column”) and select it by clicking an empty spot, for example next to the “See also” heading.' },
      { html: 'On the left, click 📎 “Connecting to a database”.', img: 'EXA-04_S27_EN', cap: 'The “Connecting to a database” window' },
      { html: 'Choose “Select database” (for example, News), “Selection” (Latest, The oldest or Random), “Tags” (“Any tag” by default) and the “Sections” to show content from. Click “Save”.' }
    ] },
    { t: 'h2', id: 'card', text: 'Static and dynamic cards' },
    { t: 'p', html: 'Hover over a card in the announcement block — the “Card” label appears. Click the label: two buttons appear on the left — ✎ “Edit content” (open the item) and 📎 “Static / dynamic card”.' },
    { t: 'fig', img: 'EXA-04_S28_EN', cap: 'Announcement card buttons' },
    { t: 'table', head: ['Card type', 'What it shows'], rows: [
      ['“Dynamic card”', 'An item chosen by the block’s rule (for example, the latest news item). It changes on its own.'],
      ['“Static card”', 'A specific item you chose from the list (there is “Search by title”). It doesn’t change until you choose another one.']
    ] },
    { t: 'fig', img: 'EXA-04_S29_EN', cap: 'The “Announcement card” window: “Static card” is selected' },
    { t: 'example', html: 'For example, on the main page you can pin an important news item in the first card (static) and leave the other two dynamic — they will show the latest news.' }
  ],
  related: ['databases', 'db-cards']
}

);

/* UNVERIFIED LABELS: «Створити зону +» → “Create zone +” and «Додати блок +» → “Add block +” (base labels verified, “+” is the icon); «Видалити зону? Усі блоки в цій зоні будуть видалені й відновленню не підлягають. Продовжити видалення?» → “Delete zone? All blocks in this zone will be deleted and cannot be restored. Continue deleting?” (only “Delete zone?” verified); «Видалення відбудеться для всіх мов!» → “Deletion will be applied to all languages!” (verified as part of a longer platform string); «Блоки пошуку» → “Search blocks”; «Базові блоки» → “Base blocks” (per brief); «Детальніше» → “More details” (default Button text, as in EN v1.x guide); «Більше деталей» → “Learn more”; «Дивіться також» → “See also” (site text); «Зона N» → “Zone N”; «режим конструктора» → “builder mode” (not a UI label); example site texts «Зв’язатися з нами» → “Contact us”, «Дізнатися ціну» → “Get a price”, «Розробка вебсайтів» → “Website development”; «Додати блок · ttl · txt · gap · quo · img» → “Add block · ttl · txt · gap · quo · img”. */

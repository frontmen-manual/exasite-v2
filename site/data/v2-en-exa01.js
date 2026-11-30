/* EXA-01 "Getting started" — EN v2.0 (30.11.2026), translated from UA v2.x. */
HC.en.articles.push(

{ slug: 'welcome', cat: 'start', level: 1,
  title: 'What Exasite is and where to start',
  source: 'EXA-01 v2.0 · introduction',
  lead: 'Your website is under your control. And managing it is easier than it looks.',
  outcome: 'You will know what the platform can do, how a page is built and where to start your everyday work.',
  blocks: [
    { t: 'p', html: 'Exasite is a platform for managing your website. With it, you update texts and images yourself, add pages, work with news and other content, and check how the site looks on a computer and a smartphone. No programming is needed.' },
    { t: 'p', html: 'You make all changes right on the site page: open the page you need, click a text or a photo and change it. The platform saves your changes automatically.' },
    { t: 'h2', id: 'benefits', text: 'What you can do on the platform' },
    { t: 'features', items: [
      { n: '01', title: 'Update content', html: 'Change headings, texts and photos on any page. <i>For example, update a service description or replace the team photo.</i>' },
      { n: '02', title: 'Build pages from ready-made blocks', html: 'Add ready-made blocks to a page — a heading, text with a photo, a gallery, contacts — and change their order.' },
      { n: '03', title: 'Manage the site structure', html: 'Create new pages, turn them on and off, change their addresses and where they appear in menus.' },
      { n: '04', title: 'Work with content collections', html: 'Keep news, projects and other content in databases and show them on pages in announcement blocks.' },
      { n: '05', title: 'Run several language versions', html: 'Fill in pages separately in each site language and, when needed, use automatic translation.' },
      { n: '06', title: 'Check the result', html: 'See the page in the smartphone view and the way a visitor sees it, before you share the link.' }
    ] },
    { t: 'h2', id: 'levels', text: 'Start with level one' },
    { t: 'p', html: 'You don’t need to know everything the platform can do right away. Working with Exasite is split into three levels. Level one is enough for everyday updates.' },
    { t: 'levels', items: [
      { n: '1', title: 'Everyday updates', html: 'Find a page, change a text or an image and check the result. This is covered in the “Getting started” chapter.', link: 'quickstart' },
      { n: '2', title: 'Page content', html: 'Add and arrange blocks, set up spacing, reuse ready-made parts (snapshots). Chapters EXA-04…EXA-06.' },
      { n: '3', title: 'Site settings', html: 'Languages, databases, redirects, users and general settings. This is usually done by the project administrator. Chapters EXA-07…EXA-11.' }
    ] },
    { t: 'callout', kind: 'tip', html: 'This guide is written for the “Administrator” role: all screenshots were taken with this role. You can see your role in the top right corner, next to your login.' },
    { t: 'h2', id: 'contents', text: 'Guide contents' },
    { t: 'table', head: ['Chapter', 'What it covers'], rows: [
      ['EXA-01 Getting started', 'Signing in, the workspace, menus, first edit and check'],
      ['EXA-02 Site structure', '“Site structure”, “Sitemap”, creating a page'],
      ['EXA-03 Page management', 'Title, address, activity, menus, page template'],
      ['EXA-04 Page builder', 'Zones, blocks, texts, photos, announcements'],
      ['EXA-05 Grid, spacing & responsiveness', 'Grid, block label, Desktop and Mobile spacing'],
      ['EXA-06 Snapshots', 'Saved blocks and saved zones'],
      ['EXA-07 Languages & translation', 'Language versions, a new language, automatic translation'],
      ['EXA-08 Text & media', 'Photo bank, video bank, interface texts'],
      ['EXA-09 URLs & redirects', 'Page alias, 301 redirects and canonical URL'],
      ['EXA-10 Databases', 'Databases, cards, fields, tags, links to sections'],
      ['EXA-11 Users & settings', 'Platform users, general settings'],
      ['EXA-12 Checking & publishing', 'Hidden content, viewing as a visitor, checklist'],
      ['EXA-13 Tips and recommendations', 'Photo sizes, SEO, texts for the website'],
      ['EXA-14 FAQ & glossary', 'Answers to common questions and terms']
    ] }
  ],
  related: ['platform-basics', 'login', 'workspace']
},

{ slug: 'platform-basics', cat: 'start', level: 1,
  title: 'How a page is built: page → zone → block → element',
  source: 'EXA-01 v2.0 · topic 01',
  lead: 'Four words you will need in every chapter.',
  outcome: 'You will understand what the parts of a page are called and where each thing is edited.',
  blocks: [
    { t: 'p', html: 'Every site page on the platform consists of nested parts. It helps to know them: this makes it easier to find the right place and understand the platform’s hints.' },
    { t: 'table', head: ['Part', 'What it is', 'Example'], rows: [
      ['Page', 'A separate site address with its own content.', 'The “About us” page at /en/about-us/'],
      ['Zone', 'An area of the page that holds blocks. A zone sets the number of columns and the theme (background) of a section.', '“Zone 1” on the main page'],
      ['Block', 'The main building part of a page: a heading, text with a photo, a gallery, contacts and so on.', 'The “Text + Image (left)” block — photo on the left, text on the right'],
      ['Element', 'The smallest part of a block that you change: a heading, a paragraph, a button, an image.', 'The “Our services” heading inside a block']
    ] },
    { t: 'p', html: 'Besides regular zones, every page has shared parts of the site: “Header” (the top with the logo and menu), “Breadcrumbs” (the path to the page, for example “Main → About us”) and “Footer” (the bottom of the site). You can see them in the left panel.' },
    { t: 'fig', img: 'EXA-01_S02_EN', cap: 'The main page in the workspace: the left panel with “Header”, “Zone 1”, “Footer” and the page itself' },
    { t: 'callout', kind: 'note', title: 'New terms', html: '<b>Micro block</b> — the simplest block with one or two elements (just a heading, just text, just a button). <b>Base blocks</b> — ready-made blocks that are more complex than micro blocks (text with a photo, a gallery, contacts). <b>Announcement blocks</b> show content from a database, for example the latest news. Details are in the [[modules-library|“Page builder”]] chapter.' }
  ],
  related: ['workspace', 'modules-library']
},

{ slug: 'login', cat: 'start', level: 1,
  title: 'Signing in to the platform',
  source: 'EXA-01 v2.0 · topic 02',
  lead: 'Your login and password are provided by the project administrator.',
  outcome: 'You will sign in to the platform and see your site in the workspace.',
  blocks: [
    { t: 'p', html: 'The platform opens at your site address with <code>/admin</code> added. For example, if your site is <code>https://example.com</code>, the sign-in page is <code>https://example.com/admin</code>.' },
    { t: 'steps', items: [
      { html: 'Open the sign-in page. The “Authorization” window appears.', img: 'EXA-01_S01_EN', cap: 'The “Authorization” window' },
      { html: 'In the “Login or email” field, enter your login or email.' },
      { html: 'In the “Password” field, enter your password and click “Sign in”. The site’s main page opens in the platform workspace.' }
    ] },
    { t: 'callout', kind: 'important', html: 'Do not share your login and password with other people. If a colleague needs access, the project administrator will create a separate user for them (chapter [[users-roles|“Users and roles”]]).' },
    { t: 'callout', kind: 'tip', html: 'If two-factor authentication (2FA) is turned on for the project, after the password the platform will ask for a code sent to your email. The code is valid for a limited time.' },
    { t: 'h2', id: 'check', text: 'How to check' },
    { t: 'p', html: 'After you sign in, you see your role and login in the top right corner (for example, “Administrator” with your login under it), and the “Site structure” and “Menu” buttons above the page.' },
    { t: 'faq', items: [
      { q: 'Forgot your password or can’t sign in?', a: 'Check the keyboard layout and Caps Lock, then enter the password again. There is no password recovery link on the sign-in page: ask the project administrator to set a new password in “Admin panel users” → “Edit”.' }
    ] }
  ],
  related: ['workspace']
},

{ slug: 'workspace', cat: 'start', level: 1,
  title: 'The workspace: what is where',
  source: 'EXA-01 v2.0 · topic 03',
  lead: 'The workspace is your website with the platform panels around it.',
  outcome: 'You will know what each button on the top and left panels is for.',
  blocks: [
    { t: 'p', html: 'After you sign in, you see the site page the way visitors will see it, with the platform panels around it. Only you see these panels; site visitors do not.' },
    { t: 'fig', img: 'EXA-01_S02_EN', cap: 'The workspace: the top panel, the left panel and the site page' },
    { t: 'h2', id: 'top', text: 'Top panel' },
    { t: 'table', head: ['Button', 'What it does'], rows: [
      ['“Site structure”', 'Opens the list of site pages with language tabs. From here you go to the page you need.'],
      ['“Menu”', 'Opens the platform sections: “Photo bank”, “Video bank”, “Tags”, “Redirects”, “Databases”, “Translator”, “Interface texts”, “Settings” and others.'],
      ['Role and login (on the right)', 'Open the user menu: “Admin panel users”, “Logout”, interface language EN · UA · DE.']
    ] },
    { t: 'h2', id: 'left', text: 'Left panel' },
    { t: 'table', head: ['Element', 'What it does'], rows: [
      ['The exasite logo', 'Takes you back to the site’s main page.'],
      ['Monitor / smartphone', 'Switches the page view: Desktop (computer) or Mobile (smartphone, 430 px).'],
      ['“Grid”', 'Shows the grid columns (1…24) over the page. Helps you align blocks. Details — EXA-05.'],
      ['“Show hidden”', 'Shows disabled blocks and zones faded. On by default. Visitors don’t see disabled blocks.'],
      ['“Header”, “Breadcrumbs”, “Zone 1”, “Footer”', 'Thumbnails of the page parts. Clicking a block thumbnail scrolls the page to that block.']
    ] },
    { t: 'h2', id: 'page', text: 'The page and service markers' },
    { t: 'p', html: 'The path is shown above the page (a house icon / the page title). When you hover over a block, a frame and a label appear around it, for example “Base blocks · CL: 1 · CR: 24 · L: 0 · T: 0 · R: 0 · B: 100 · Configuration”. The label shows the block type and its spacing; how to read it is explained in the [[block-label|“Grid, spacing & responsiveness”]] chapter.' },
    { t: 'fig', img: 'EXA-01_S07_EN', cap: 'Hovering over a block: the frame, the block label and the zone strip on the left' },
    { t: 'p', html: 'In the bottom right corner there is a round “Open a new tab as a visitor” button — it shows the page without the platform panels.' },
    { t: 'callout', kind: 'tip', html: 'A horizontal scroll bar may appear at the bottom of the window — this is normal: the workspace is designed for a site width of 1280–1440 px plus the panels. Maximize the browser window or zoom out in the browser (Ctrl and “−”).' }
  ],
  related: ['menus', 'open-page']
},

{ slug: 'menus', cat: 'start', level: 1,
  title: '“Site structure”, “Menu” and the user menu',
  source: 'EXA-01 v2.0 · topic 04',
  lead: 'Three buttons at the top lead to everything the platform can do.',
  outcome: 'You will know where to find the site pages, the platform sections and how to log out.',
  blocks: [
    { t: 'h2', id: 'structure', text: '“Site structure”' },
    { t: 'p', html: 'Click “Site structure” to see the list of pages. At the top are the site language tabs (EN · UA · DE): the list is shown in the selected language. The “Edit” link opens the “Sitemap” screen, where pages are created and set up.' },
    { t: 'fig', img: 'EXA-01_S03_EN', cap: '“Site structure”: language tabs, the page list and “Edit”' },
    { t: 'h2', id: 'menu', text: '“Menu”' },
    { t: 'p', html: 'The “Menu” button opens the platform sections.' },
    { t: 'fig', img: 'EXA-01_S04_EN', cap: '“Menu”: platform sections' },
    { t: 'table', head: ['Item', 'What it is for', 'Guide chapter'], rows: [
      ['“Photo bank”', 'All site images: uploading, ALT, titles', 'EXA-08'],
      ['“Video bank”', 'Videos from YouTube / Vimeo or your own files', 'EXA-08'],
      ['“Tags”', 'Labels for database content', 'EXA-10'],
      ['“Redirects”', 'Sending visitors from old addresses to new ones', 'EXA-09'],
      ['“Databases”', 'News, projects and other card-based content', 'EXA-10'],
      ['“Translator”', 'Automatic translation settings', 'EXA-07'],
      ['“Interface texts”', 'Service texts of the site: buttons, captions, messages', 'EXA-08'],
      ['“Settings”', 'General project settings', 'EXA-11'],
      ['“Spacing settings”', 'Default block spacing for the whole site', 'EXA-05']
    ] },
    { t: 'p', html: '“Interface texts” has a submenu: “All texts” and “On this page”.' },
    { t: 'fig', img: 'EXA-01_S05_EN', cap: 'The “Interface texts” submenu: “All texts” and “On this page”' },
    { t: 'h2', id: 'user', text: 'User menu' },
    { t: 'p', html: 'Click your role and login in the top right corner. There are three actions here:' },
    { t: 'list', items: [
      '“Admin panel users” — the list of platform users (EXA-11);',
      '“Logout” — logs you out of the platform;',
      'EN · UA · DE — the platform interface language. It switches the panel and button labels; the site content does not change.'
    ] },
    { t: 'fig', img: 'EXA-01_S06_EN', cap: 'The user menu: “Admin panel users”, “Logout”, interface language' },
    { t: 'callout', kind: 'important', html: 'After working on someone else’s computer, always click “Logout”.' }
  ],
  related: ['open-page', 'sitemap']
},

{ slug: 'open-page', cat: 'start', level: 1,
  title: 'How to find and open a page',
  source: 'EXA-01 v2.0 · topic 05',
  lead: 'Three ways to get to a page.',
  outcome: 'You will open the page you need in the workspace.',
  blocks: [
    { t: 'h2', id: 'ways', text: 'Ways' },
    { t: 'table', head: ['Way', 'How'], rows: [
      ['Through “Site structure”', 'Click “Site structure”, choose a language tab and click the page title.'],
      ['Through the site’s own menu', 'Click the menu items in the site header, like a regular visitor: the platform opens that page in the workspace.'],
      ['Through “Sitemap”', '“Site structure” → “Edit” → click the page title in the column of the language you need.']
    ] },
    { t: 'steps', items: [
      { html: 'Click “Site structure”.', img: 'EXA-01_S03_EN', cap: 'The page list in “Site structure”' },
      { html: 'Choose a language tab (for example, EN) and click the page title, for example “About us”.' },
      { html: 'The page opens in the workspace. You can see the page title in the path above it.' }
    ] },
    { t: 'callout', kind: 'note', html: 'Sections opened from “Menu” (for example, “Databases”) open in the first site language. Choose the language you need with the language tabs in the top right corner.' }
  ],
  related: ['edit-text', 'menus']
},

{ slug: 'edit-text', cat: 'start', level: 1,
  title: 'How to change a text or a heading',
  source: 'EXA-01 v2.0 · topic 06',
  lead: 'Click the text and edit it. Saving is automatic.',
  outcome: 'The new text will appear on the page and stay there after a reload.',
  blocks: [
    { t: 'steps', items: [
      { html: 'Open the page and click the text you want to change. A thin frame appears around the field, and a formatting panel appears on the right.', img: 'EXA-04_S13_EN', cap: 'Clicking a heading: the editing field and the “Alignment” / “Text style” panel' },
      { html: 'Select the old text and type the new one.' },
      { html: 'Click outside the field (for example, on the gray background above the page). The platform saves the change automatically.' },
      { html: 'Reload the page (F5) and make sure the new text is there.', img: 'EXA-04_S15_EN', cap: 'The new heading after saving' }
    ] },
    { t: 'callout', kind: 'tip', html: 'For a heading, you can choose “Text style” (Heading 1…Heading 6) and “Alignment” (left, center, right) in the panel on the right. For a paragraph — “Alignment” and “Format” (plain text, bulleted or numbered list).' },
    { t: 'callout', kind: 'important', html: 'The text changes only in the current language version of the page. Edit other languages separately (EXA-07).' }
  ],
  related: ['replace-image', 'text-editing']
},

{ slug: 'replace-image', cat: 'start', level: 1,
  title: 'How to replace an image',
  source: 'EXA-01 v2.0 · topic 07',
  lead: 'All photos come from the “Photo bank” — the site’s image library.',
  outcome: 'The new photo will appear on the page.',
  blocks: [
    { t: 'steps', items: [
      { html: 'Click the image on the page. The “Image” window opens: “Main image” and “Mobile image” on the left, “Photo bank” on the right.', img: 'EXA-04_S16_EN', cap: 'The “Image” window with the photo bank' },
      { html: 'Choose a photo in the photo bank. If the photo you need isn’t there yet, click “Upload new” and choose a file on your computer.', img: 'EXA-04_S17_EN', cap: 'Choosing a photo in the photo bank' },
      { html: 'Click the check mark button. The new photo appears on the page.', img: 'EXA-04_S18_EN', cap: 'The block with the new photo' }
    ] },
    { t: 'callout', kind: 'tip', html: '“Mobile image” is a separate photo for smartphones (for example, a vertical one). If you don’t choose one, the main image is shown on smartphones.' },
    { t: 'callout', kind: 'note', html: 'The alternative text (ALT) and the photo title are filled in in the “Photo bank” (EXA-08). ALT matters for search engines and for people who use screen readers.' }
  ],
  related: ['block-images', 'photobank', 'desktop-mobile']
},

{ slug: 'desktop-mobile', cat: 'start', level: 1,
  title: 'How to check a page on a smartphone',
  source: 'EXA-01 v2.0 · topic 08',
  lead: 'The monitor and smartphone buttons in the left panel.',
  outcome: 'You will see how the page will look on a narrow screen.',
  blocks: [
    { t: 'steps', items: [
      { html: 'In the left panel, click the smartphone icon (tooltip “Mobile 430px”). The page becomes narrow, like on a phone.', img: 'EXA-01_S08_EN', cap: 'The page in Mobile view (430 px)' },
      { html: 'Scroll through the page and check the texts, photos and spacing.' },
      { html: 'To go back, click the monitor icon.' }
    ] },
    { t: 'callout', kind: 'important', html: 'Spacing for Desktop and Mobile is set separately: a change in one view does not change the other — see [[mobile-spacing|Spacing for smartphones]].' },
    { t: 'callout', kind: 'tip', html: 'The Mobile view on the platform is an approximation. Before an important publication, open the page on a real smartphone.' }
  ],
  related: ['visitor-preview', 'mobile-spacing']
},

{ slug: 'visitor-preview', cat: 'start', level: 1,
  title: 'How to see a page through a visitor’s eyes',
  source: 'EXA-01 v2.0 · topic 09',
  lead: 'No frames, labels or disabled blocks.',
  outcome: 'You will see the page the way a site visitor sees it.',
  blocks: [
    { t: 'steps', items: [
      { html: 'In the bottom right corner of the workspace, click the round “Open a new tab as a visitor” button.', img: 'EXA-01_S09_EN', cap: 'The “Open a new tab as a visitor” button' },
      { html: 'The page opens in a new tab without the platform panels. Disabled blocks are not shown here.', img: 'EXA-01_S10_EN', cap: 'The page in visitor view' },
      { html: 'Close the tab to go back to editing.' }
    ] },
    { t: 'callout', kind: 'note', html: 'This view opens only for you while you are signed in to the platform. Whether all visitors can see the page depends on whether it is active (EXA-03, EXA-12).' }
  ],
  related: ['publish-model', 'page-settings']
}

);

/* UNVERIFIED LABELS: «Авторизація» → “Authorization”; «Логін або email» → “Login or email” (as in EN v1.x guide); «Увійти» → “Sign in” (as in EN v1.x guide); «Базові блоки · КЛ: 1 · КП: 24 · Л: 0 · В: 0 · П: 0 · Н: 100 · Конфігурація» → “Base blocks · CL: 1 · CR: 24 · L: 0 · T: 0 · R: 0 · B: 100 · Configuration” (abbreviations not in label file; “Configuration” is verified); «Хлібні крихти» on the page path example «Головна → Про нас» → “Main → About us” (site texts); «Користувачі й ролі» (chapter link text) → “Users and roles”. */

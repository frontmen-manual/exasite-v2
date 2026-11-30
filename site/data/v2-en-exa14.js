/* EXA-14 "FAQ & glossary" — EN v2.0 (30.11.2026), translated from UA v2.x. */
HC.en.articles.push(

{ slug: 'faq', cat: 'faq', level: 1,
  title: 'Frequently asked questions',
  source: 'EXA-14 v2.0 · topic 01',
  lead: 'Short answers to common situations.',
  outcome: 'You will quickly find a solution to a common situation.',
  blocks: [
    { t: 'faq', items: [
      { q: 'Where is the “Save” button on the page?', a: 'There isn’t one: texts, photos and block settings are saved automatically when you leave the field. The “Save” button exists only in forms (page settings, photos, project settings).' },
      { q: 'I added a block, but it isn’t on the site.', a: 'A new block is added disabled. Select the block and click the eye, “Enable” (EXA-04).' },
      { q: 'The page is created, but its address shows a 404.', a: 'A new page is inactive. Turn on “Active” for the language you need in “Edit page”, or use the eye in the “Sitemap” (EXA-03).' },
      { q: 'I can’t select a block — text editing opens right away.', a: 'This happens with blocks that consist only of text. Click an empty spot next to the text. The block buttons (⚙, eye, trash can) appear on the left even while you are editing text.' },
      { q: 'I changed the text in Ukrainian, but the English text is still the old one.', a: 'Texts in each language are separate. Open the page in English (“Site structure” → EN) and change the text there, or use automatic translation (EXA-07).' },
      { q: 'I deleted a block — how do I get it back?', a: 'A deleted block can’t be restored, and it is deleted in all languages. If the block was saved as a snapshot, insert it again from “Modules” → “Snapshots”. In the future, disable a block instead of deleting it.' },
      { q: 'Can I go back to a previous version of a page or text?', a: 'No: the platform has no version history, and changes to texts and photos are saved immediately. To be on the safe side: before a big change, save the block or zone as a snapshot (EXA-06), prepare new versions in a disabled block, and disable what you don’t need instead of deleting it. Deleted blocks and zones can’t be restored.' },
      { q: 'A horizontal scroll bar appeared at the bottom of the workspace.', a: 'That’s normal: the workspace is designed for a wide screen. Maximize the window or zoom out in your browser.' },
      { q: 'Why does “Databases” open in English?', a: 'Sections from the “Menu” open in the site’s first language. Switch the language tab at the top right.' },
      { q: 'Where do I change the label on the “Learn more” button?', a: '“Menu” → “Interface texts” → “On this page” or “All texts” (EXA-08).' },
      { q: 'How do I sign out of the platform?', a: 'Click your role and login at the top right → “Logout”.' },
      { q: 'Who can add a new user?', a: 'A user with access to “Admin panel users”: the user menu at the top right → “Add user” (EXA-11).' }
    ] }
  ],
  related: ['glossary-terms']
},

{ slug: 'glossary-terms', cat: 'faq', level: 1,
  title: 'Glossary',
  source: 'EXA-14 v2.0 · topic 02',
  lead: 'The terms used in this guide, in plain words.',
  outcome: 'You will quickly recall what a term means.',
  blocks: [
    { t: 'terms', items: [
      { term: 'Exasite platform', html: 'A platform for managing your website: texts, photos, pages, materials, languages — no coding needed.' },
      { term: 'Workspace', html: 'A site page with the platform panels around it (EXA-01).' },
      { term: 'Page', html: 'A separate address on the site with its own content.' },
      { term: 'Zone', html: 'An area of a page that holds blocks; it has a number of columns and a theme (EXA-04).' },
      { term: 'Block', html: 'The main building part of a page: text with a photo, a gallery, contacts, etc.' },
      { term: 'Micro block', html: 'The simplest block, made of one or two elements: a heading, text, a button, an image.' },
      { term: 'Base blocks', html: 'Ready-made, more complex blocks styled for your site.' },
      { term: 'Announcement block', html: 'A block that shows cards from a database (for example, the latest news).' },
      { term: 'Element', html: 'The smallest part of a block: a heading, a paragraph, a button, a photo.' },
      { term: 'Snapshot', html: 'A saved copy of a block or zone for reuse (EXA-06).' },
      { term: 'Saved zones', html: 'Snapshots of whole zones; you insert them from the “Create zone” window.' },
      { term: 'Grid', html: 'Invisible columns (24 on Desktop, 4 on Mobile) that blocks align to (EXA-05).' },
      { term: 'Spacing', html: 'Empty space around a block or zone, in pixels. Modes: “Auto” and “Manual”.' },
      { term: 'Block label', html: 'The caption above a block when you hover over it: the category and spacing (CL, CR, L, T, R, B).' },
      { term: 'Sitemap', html: 'A screen with a tree of all pages and languages: creating pages, activity, settings (EXA-02).' },
      { term: 'Alias', html: 'The part of the page address in Latin characters, for example our-services.' },
      { term: 'Active page', html: 'A page that visitors see in a particular language.' },
      { term: 'Redirect', html: 'A rule that sends visitors from one address to another: “301 from old to new” (standard 301) or “Use old URL” (canonical URL) (EXA-09).' },
      { term: 'Database', html: 'A set of similar materials (cards): news, projects (EXA-10).' },
      { term: 'Card', html: 'One material in a database, with a title, date, photo and its own page.' },
      { term: 'Category fields', html: 'The set of fields you fill in on the cards of a database.' },
      { term: 'Static / dynamic card', html: 'An announcement card: a material you chose by hand, or a material picked by the block’s rule.' },
      { term: 'Tag', html: 'A label for grouping cards.' },
      { term: 'Photo bank / Video bank', html: 'The site’s libraries of images and videos (EXA-08).' },
      { term: 'Interface texts', html: 'The site’s service texts: button labels, captions, the cookie banner.' },
      { term: 'ALT', html: 'An alternative description of an image for search engines and screen readers.' },
      { term: 'Automatic translation', html: 'Translation of texts through DeepL or OpenAI using the project’s key (EXA-07).' },
      { term: 'Desktop / Mobile', html: 'How the page looks on a computer and on a smartphone (430 px).' },
      { term: '“Show hidden”', html: 'A switch that shows disabled blocks faded in the workspace.' },
      { term: 'Role', html: 'A set of user permissions on the platform. Your role is “Administrator”; you can see it at the top right (EXA-11).' },
      { term: '2FA', html: 'Two-factor authentication: a code sent to your email when you sign in.' }
    ] }
  ],
  related: ['faq', 'welcome']
}

);

/* UNVERIFIED LABELS: «Детальніше» (site button text, an interface text of the site, not in the labels file) → “Learn more”.
   NOTES: «Стандартний 301» / «Канонічний URL» → “301 from old to new” / “Use old URL” (redirects.type_redirect_301 / type_redirect_url; short list labels are “301” / “URL”).
   «Вийти» → “Logout” (menu_top.logout). «Створення зони» → “Create zone” (containers.create_group). Block label abbreviations КЛ, КП, Л, В, П, Н → CL, CR, L, T, R, B (block-spacing.side_*). */

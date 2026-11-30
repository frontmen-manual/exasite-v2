/* EXA-03 "Page management" — EN v2.0 (30.11.2026), translated from UA v2.x. */
HC.en.articles.push(
{ slug: 'page-settings', cat: 'pages', level: 2,
  title: 'Page settings: title, address, activity, menus',
  source: 'EXA-03 v2.0',
  lead: 'Everything about one page — in a single “Edit page” form.',
  outcome: 'You will set up the page title, address, activity and display locations.',
  blocks: [
    { t: 'h2', id: 'page-settings', text: 'Page settings: the “Edit page” form' },
    { t: 'p', html: '<i>Title, address and activity are set separately for each language.</i>' },
    { t: 'p', html: 'The form opens from the “Sitemap”: hover over the page and click ✎ (“Edit page”).' },
    { t: 'fig', img: 'EXA-03_S01_EN', cap: 'The “Edit page” form: the EN (English) language block' },
    { t: 'p', html: 'The form consists of language blocks (“EN (English)”, “UA (Українська)”, “DE (Deutsch)”) and general settings at the bottom.' },
    { t: 'h3', id: 'page-settings-lang-fields', text: 'Fields for each language' },
    { t: 'table', head: ['Field', 'What it is', 'Example'], rows: [
      ['“Title page”', 'The title in the menu, in the path and in the browser tab title.', '“About us”'],
      ['“Alternative menu title (if needed)”', 'A shorter title just for the site menu, if the main one is too long.', 'The page “Regulations on the processing and protection of personal data”, shown in the menu as “Privacy”'],
      ['“Alias”', 'The part of the page address after the language. The platform creates it from the title; you can change it.', 'our-services → /en/our-services/'],
      ['“Redirect URL”', 'A service field. Leave it empty: to send visitors from one address to another, use “Menu” → “Redirects” (EXA-09).', '—'],
      ['“Active”', 'Whether the page is shown in this language. The same as the eye next to the language name.', '☑ — the page is visible']
    ] },
    { t: 'fig', img: 'EXA-03_S02_EN', cap: 'The UA (Українська) language block: title, alternative title, alias' },
    { t: 'callout', kind: 'important', html: 'After you change the alias, the old page address will stop working. If links already lead to it (from ads, social media, other sites), add a redirect from the old address to the new one (EXA-09).' },
    { t: 'h3', id: 'page-settings-general', text: 'General settings and display locations' },
    { t: 'p', html: 'These settings are shared by all language versions of the page.' },
    { t: 'table', head: ['Field', 'What it does'], rows: [
      ['“Template”', 'The page layout template (options “—”, “default”, “index”). Usually “default”; change it only on the developers’ advice.'],
      ['“Display in bread crumbs”', 'Whether to show the page in the “Main → …” path above the content.'],
      ['“Available only to authorized users”', 'Only people who are signed in can see the page.'],
      ['“Show in HTML Sitemap”', 'Whether to include the page in the HTML sitemap — a list of pages for visitors and search engines.'],
      ['“Show in the main navigation menu”', 'Whether the page appears in the menu in the site header.'],
      ['“Show in footer”', 'Whether the page appears in the menu at the bottom of the site.']
    ] },
    { t: 'fig', img: 'EXA-03_S03_EN', cap: '“General settings” and “Display locations”' },
    { t: 'p', html: 'At the bottom of the form are “Cancel” and “Save”. Changes in the form are saved only with the “Save” button.' },
    { t: 'callout', kind: 'note', html: 'After “Save”, the platform opens the site’s main page in the first language. To go back to your page, use “Site structure”.' },
    { t: 'h2', id: 'page-activity', text: 'How to turn a page on or off' },
    { t: 'p', html: '<i>Activity is set separately for each language.</i>' },
    { t: 'p', html: 'For example, you can turn a page on only in Ukrainian while the English version is still being prepared.' },
    { t: 'steps', items: [
      { html: 'Open “Edit page” (the ✎ button in the “Sitemap”).' },
      { html: 'In the block of the language you need, check “Active” or click the eye to the right of the language name. It is the same switch.', img: 'EXA-03_S04_EN', cap: 'The eye next to “UA (Українська)” — on' },
      { html: 'Click “Save”.' }
    ] },
    { t: 'p', html: 'A quicker way is in the “Sitemap”: hover over the page title in the language column and click the eye. A gray title means the page is inactive.' },
    { t: 'h3', id: 'page-activity-check', text: 'How to check' },
    { t: 'p', html: 'Open the page address in another browser or in incognito mode (where you are not signed in). An active page opens; an inactive one shows a 404 page (page not found).' },
    { t: 'gallery', items: [
      { img: 'EXA-12_S03_EN', cap: 'An active page without signing in' },
      { img: 'EXA-12_S04_EN', cap: 'An inactive language version without signing in: a 404 page' }
    ] },
    { t: 'h2', id: 'menu-visibility', text: 'A page in the site menu: show or hide' },
    { t: 'p', html: '<i>An active page doesn’t have to be in the menu.</i>' },
    { t: 'steps', items: [
      { html: 'Open “Edit page” and scroll down to “Display locations”.' },
      { html: 'Check or uncheck “Show in the main navigation menu” and “Show in footer”.', img: 'EXA-03_S05_EN', cap: 'The page is removed from the header and footer menus' },
      { html: 'Click “Save”.' }
    ] },
    { t: 'example', html: 'For example, a thank-you page shown after a form is submitted is made active but not shown in the menu: a visitor gets to it only after sending the form.' },
    { t: 'p', html: 'The order of menu items follows the order of pages in the “Sitemap” (EXA-02).' }
  ],
  related: ['publish-model', 'sitemap', 'page-order-delete']
}
);

/* UNVERIFIED LABELS: «Показувати в основному навігаційному меню» → “Show in the main navigation menu” (as in EN v1.x guide); «Показувати у футері» → “Show in footer”; «EN (English)» / «UA (Українська)» / «DE (Deutsch)» kept as language self-names; example site texts «Положення про обробку та захист персональних даних» → “Regulations on the processing and protection of personal data”, «Конфіденційність» → “Privacy”; «Головна → …» → “Main → …”. Note: «Назва сторінки» → “Title page”, «Показувати у хлібних крихтах» → “Display in bread crumbs” are exact labels from the file. */

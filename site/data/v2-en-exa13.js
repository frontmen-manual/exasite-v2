/* EXA-13 "Tips and recommendations" — EN v2.0 (30.11.2026), translated from UA v2.x. */
HC.en.articles.push(

{ slug: 'photo-guide', cat: 'tips', level: 1,
  title: 'Photos for your site: size, proportions, file weight',
  source: 'EXA-13 v2.0 · photos',
  lead: 'Which photos to upload so they look sharp and the page loads fast.',
  outcome: 'You will prepare photos of the right size and weight for any block.',
  blocks: [
    { t: 'p', html: 'Photos are the heaviest part of a page. A photo that is too large slows the site down; one that is too small looks blurry on a big screen. Below: what the platform supports and which sizes we recommend.' },
    { t: 'h2', id: 'platform', text: 'What the platform accepts' },
    { t: 'table', head: ['Parameter', 'Value'], rows: [
      ['Formats', 'JPG or PNG (upload to the “Photo bank”, up to 10 files at a time).'],
      ['File size', 'Up to 10 MB per file.'],
      ['Optimization', 'The platform converts photos to WebP by itself — it is a lighter format. You don’t need to convert them in advance.'],
      ['Site width', 'The working page width is 1280–1440 px; the Mobile view is 430 px.'],
      ['Mobile version of a photo', 'In the “Images” window, you can set a separate “Mobile image” for smartphones ([[replace-image|How to replace a photo]]).']
    ] },
    { t: 'h2', id: 'sizes', text: 'Recommended sizes' },
    { t: 'p', html: 'Modern screens (Retina, smartphones) have double pixel density. So a photo should be about twice as wide as the space it takes up on the page.' },
    { t: 'table', head: ['Where the photo goes', 'Width, px', 'Proportions'], rows: [
      ['Full screen width (first screen, banner)', '1920–2560', '16:9 or 21:9'],
      ['Full width of the site content', '1440–1920', '16:9 or 3:2'],
      ['Half width (text + photo)', '1200–1440', '4:3, 3:2 or 1:1'],
      ['Card, one third or one quarter of the width', '800–1000', 'same as the neighboring cards'],
      ['“Mobile image”', '860–1290', '4:5, 1:1 or 3:4 (more vertical)'],
      ['Logos and icons', 'PNG with a transparent background', 'as in the original']
    ] },
    { t: 'callout', kind: 'tip', html: 'The easiest guide is the photo that is already in the block. In the “Photo bank”, each photo shows its size in pixels: make the new photo no smaller and with the same proportions.' },
    { t: 'h2', id: 'weight', text: 'File weight' },
    { t: 'list', items: [
      'Aim for 200–500 KB for a large photo and up to 200 KB for a card. 10 MB is the platform limit, not a recommendation.',
      'Photos from a phone or camera (4000–6000 px, 5–15 MB) should first be scaled down to the width you need. Free services such as Squoosh or TinyPNG work well, or use “Export” in any image editor.',
      'Save photographs as JPG (quality 75–85%); use PNG only for logos, diagrams and images with a transparent background.'
    ] },
    { t: 'h2', id: 'composition', text: 'Composition and cropping' },
    { t: 'list', items: [
      'Keep the main subject (a face, a product) close to the center: on smartphones and in different blocks, the photo may be cropped at the edges.',
      'Don’t put text on the photo itself — it can’t be translated, search engines can’t read it, and it gets tiny on a smartphone. Add text to the block instead.',
      'For smartphones, set a “Mobile image” with a more vertical composition if a wide photo looks too small in the Mobile view.',
      'Make photos in one group (team cards, service cards) in the same style and with the same proportions.'
    ] },
    { t: 'h2', id: 'names', text: 'File name, ALT and rights' },
    { t: 'list', items: [
      'File name: Latin characters, words separated by hyphens, describing the content: <code>team-office-kyiv.jpg</code>, not <code>IMG_4821.jpg</code>. This makes the photo easy to find in the “Photo bank”.',
      'Fill in the “Alternative description (ALT)” in every language of the site ([[photo-details|Photo description: ALT, TITLE]]).',
      'Use only photos your company has the rights to: your own, purchased ones, or stock photos licensed for commercial use.'
    ] },
    { t: 'check', title: 'Before you upload a photo', items: [
      'The width matches its place on the page (see the table above).',
      'The proportions are the same as in the photo you are replacing.',
      'The file is up to 500 KB.',
      'The file name is clear and in Latin characters.',
      'You have the rights to use it.'
    ] }
  ],
  related: ['photobank', 'replace-image', 'seo-basics']
},

{ slug: 'seo-basics', cat: 'tips', level: 1,
  title: 'SEO: what on the platform affects search',
  source: 'EXA-13 v2.0 · SEO',
  lead: 'How your everyday work on the platform helps your site in Google.',
  outcome: 'You will know which settings and habits improve your site’s search rankings.',
  blocks: [
    { t: 'p', html: '<b>SEO</b> (search engine optimization) is everything that helps search engines understand a page and show it to people. Most of SEO is not separate settings but careful everyday work with texts, photos and addresses.' },
    { t: 'h2', id: 'where', text: 'Where to find what affects search on the platform' },
    { t: 'table', head: ['What', 'Where', 'Tip'], rows: [
      ['Page name', '“Sitemap” → ✎ “Edit page” ([[page-settings|Page settings]])', 'The name appears in the browser tab title. Keep it short and about the content: “Teeth whitening”, not “Service 3”.'],
      ['Address (alias)', 'Same form, the “Slug” field', 'Latin characters, short, with a keyword: <code>/en/teeth-whitening/</code>.'],
      ['Headings', 'Text formatting bar → “Text style”', 'One Heading 1 per page — the main heading; sections use Heading 2, subsections Heading 3.'],
      ['Photo ALT', '“Photo bank” → photo → “Alternative description (ALT)” ([[photo-details|Photo description]])', 'Briefly describe what is shown. Separately in each language.'],
      ['Redirects', '“Menu” → “Redirects” ([[page-urls#redirects|Redirects]])', 'Changed an address? Add a “301 from old to new” redirect from the old one so you don’t lose rankings.'],
      ['Language versions', 'Names and aliases separately for each language ([[languages|Site languages]])', 'Translate the name and the alias too, not just the text.'],
      ['Company details', '“Settings” → “Microdata about company” ([[users-roles#settings|Project settings]])', 'Name, address, coordinates — for company cards in search results and on maps.'],
      ['Analytics', '“Settings” → “Connecting third-party services”', 'This is where you paste the code for Google Analytics, Search Console and other services.']
    ] },
    { t: 'callout', kind: 'note', html: 'The page form currently has no separate fields for a meta description. If your site needs custom meta descriptions, contact your project manager.' },
    { t: 'h2', id: 'texts', text: 'Texts that both people and search engines like' },
    { t: 'list', items: [
      'One page, one topic. A service that people search for separately deserves its own page.',
      'Put the main keyword (the way people search: “teeth whitening Kyiv”) in the name, the alias, Heading 1 and the first paragraph. Don’t repeat it in every other sentence.',
      'At least 300 words of useful text on a service page: what it is, who it is for, how it works, the price or how to find it out, answers to frequent questions.',
      'Lead the visitor further: below the text, add a [[edit-button|button]] to a related page or an announcement block such as “See also”.',
      'Don’t copy texts from other sites and don’t duplicate the same text on several of your own pages.'
    ] },
    { t: 'h2', id: 'technical', text: 'Speed and housekeeping' },
    { t: 'list', items: [
      'Light photos mean a fast page, and speed affects rankings ([[photo-guide|Photos for your site]]).',
      'Don’t leave empty or test pages active — turn them off ([[page-settings#page-activity|Page activity]]).',
      'Don’t delete a page that other pages link to without a redirect to the closest page on the same topic.',
      'Check the page on a smartphone: Google evaluates a site primarily by its mobile version.'
    ] },
    { t: 'check', title: 'SEO check for a new page', items: [
      'A clear name with the main keyword.',
      'A short alias in Latin characters.',
      'One Heading 1, then Heading 2.',
      'ALT on all meaningful photos, in every language.',
      'Enough useful text, with links to related pages.',
      'The page is active in the right languages and opens without signing in.'
    ] }
  ],
  related: ['page-settings', 'page-urls', 'photo-guide', 'text-guide']
},

{ slug: 'text-guide', cat: 'tips', level: 1,
  title: 'Texts for your site: structure and readability',
  source: 'EXA-13 v2.0 · texts',
  lead: 'How to write and format texts so people read them to the end.',
  outcome: 'Your texts will be easy to understand on a computer and on a smartphone.',
  blocks: [
    { t: 'p', html: 'On a website, people don’t read texts — they scan them. Visitors look for what they need in a few seconds, so help them with structure.' },
    { t: 'h2', id: 'structure', text: 'Structure' },
    { t: 'list', items: [
      'Put the most important thing first: what you offer and how it helps.',
      'A paragraph is 2–4 sentences. On a smartphone, a long paragraph turns into a “wall” of text.',
      'Add a subheading every 3–5 paragraphs (Heading 2 / Heading 3): visitors use them to find their way, and search engines use them to understand the topic.',
      'Put lists in a list, not in a line separated by commas (micro block Text or List).',
      'Every page ends with an action: a button, contacts, a form.'
    ] },
    { t: 'h2', id: 'lengths', text: 'Length guidelines' },
    { t: 'table', head: ['What', 'Recommendation'], rows: [
      ['Block heading', 'up to 60 characters, 1–2 lines on a smartphone'],
      ['Button text', '1–3 words, starting with a verb: “Book now”, “Get a price”'],
      ['Card text (service, news item)', '1–3 sentences, up to 200 characters'],
      ['Paragraph', '2–4 sentences']
    ] },
    { t: 'h2', id: 'style', text: 'Style and formatting' },
    { t: 'list', items: [
      'Use simple words and address the reader: “you will get”, not “the client is provided with”.',
      'Don’t type headings in CAPITAL LETTERS by hand — the text style sets the formatting.',
      'Don’t add empty lines to create space — use block spacing for that ([[spacing|Spacing]]).',
      'Paste texts from Word or Google Docs without formatting (Ctrl+Shift+V) so you don’t carry over other fonts.',
      'Translate each language version completely, including buttons and photo captions.'
    ] },
    { t: 'callout', kind: 'tip', html: 'After making changes, open the page in the Mobile view: if a heading takes more than three lines or a paragraph fills the whole screen, shorten it.' }
  ],
  related: ['edit-text', 'seo-basics']
}

);

/* UNVERIFIED LABELS: «Експорт» (any image editor, not a platform label) → “Export”; «Дивіться також» (example block heading on the site, not a platform label) → “See also”.
   NOTES: «Зображення» (image window) → “Images” (labels file has images.images = “Images” and databases_dbi.dbi_photo_warehouse = “Image”; the window title in the EN interface is not checked on a screenshot).
   «Аліас» (page form field) → “Slug” (pages.page_slug). «Стандартний 301» → “301 from old to new” (redirects.type_redirect_301; the short list label is “301”). */

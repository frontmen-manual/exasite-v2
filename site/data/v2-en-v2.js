/* English mode (26.11.2026). The English guide is being rewritten for the current interface;
   until then all articles are shown in Ukrainian with a notice. Old EN texts (v1.x) are kept in git history. */
HC.en = HC.en || {};
HC.en.articles = [];
HC.en.categories = [
  { id: 'start', code: 'EXA-01', title: 'Getting started', icon: 'c_start', desc: 'Signing in, the workspace, menus, first edits and checks.' },
  { id: 'structure', code: 'EXA-02', title: 'Site structure', icon: 'c_structure', desc: 'Site structure, the Sitemap, creating and ordering pages.' },
  { id: 'pages', code: 'EXA-03', title: 'Page management', icon: 'c_pages', desc: 'Title, alias, activity, menus, template.' },
  { id: 'builder', code: 'EXA-04', title: 'Page builder', icon: 'c_builder', desc: 'Zones, the Modules library, blocks, texts, images, announcements.' },
  { id: 'grid', code: 'EXA-05', title: 'Grid, spacing & responsiveness', icon: 'c_grid', desc: 'Grid, block label, Auto / Manual spacing, Desktop and Mobile.' },
  { id: 'snapshots', code: 'EXA-06', title: 'Snapshots', icon: 'c_snapshots', desc: 'Saving blocks and zones for reuse.' },
  { id: 'languages', code: 'EXA-07', title: 'Languages & translation', icon: 'c_languages', desc: 'Language versions, adding a language, automatic translation.' },
  { id: 'media', code: 'EXA-08', title: 'Text & media', icon: 'c_media', desc: 'Photobank, ALT, Videobank, interface texts.' },
  { id: 'seo', code: 'EXA-09', title: 'URLs & redirects', icon: 'c_seo', desc: 'Page alias, standard 301 and canonical URL.' },
  { id: 'databases', code: 'EXA-10', title: 'Databases', icon: 'c_databases', desc: 'Databases, fields, cards, section links, tags.' },
  { id: 'users', code: 'EXA-11', title: 'Users, roles & settings', icon: 'c_users', desc: 'Users, role differences, project settings.' },
  { id: 'publish', code: 'EXA-12', title: 'Checking & publishing', icon: 'c_publish', desc: 'What visitors see, Show hidden, checklist.' },
  { id: 'tips', code: 'EXA-13', title: 'Tips and recommendations', icon: 'c_tips', desc: 'Image sizes and weight, SEO, writing for the web.' },
  { id: 'faq', code: 'EXA-14', title: 'FAQ & glossary', icon: 'c_faq', desc: 'Answers to common questions and terms.' }
];
HC.en.quickstart = {
  title: 'Quick start',
  lead: 'Eight short lessons for everyday updates (currently in Ukrainian). After them you can find a page, change text or a photo and check the result.',
  notes: {
    'welcome': 'What the platform can do', 'platform-basics': 'Page → zone → block → element', 'login': 'Signing in',
    'workspace': 'Where the panels and buttons are', 'open-page': 'How to get to a page', 'edit-text': 'How to change text — saved automatically',
    'replace-image': 'How to replace a photo', 'visitor-preview': 'How to check the page as a visitor'
  }
};
HC.en.popular = [
  { slug: 'open-page', title: 'Find and open a page', icon: 'find' },
  { slug: 'edit-text', title: 'Change text or a heading', icon: 'text' },
  { slug: 'replace-image', title: 'Replace an image', icon: 'image' },
  { slug: 'create-page', title: 'Create a new page', icon: 'newpage' },
  { slug: 'page-settings#page-activity', title: 'Make a page visible on the site', icon: 'eye' },
  { slug: 'add-block', title: 'Add a block to a page', icon: 'blocks' },
  { slug: 'photo-guide', title: 'Which image sizes to upload', icon: 'image' },
  { slug: 'page-urls#redirects', title: 'Add a redirect', icon: 'link' }
];

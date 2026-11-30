/* EXA-07 "Languages and translation" — EN v2.0 (30.11.2026), translated from UA v2.0. */
/* The chapter is combined into one article with anchored subsections (27.11.2026). */
HC.en.articles.push(
{
 "slug": "languages",
 "cat": "languages",
 "level": 2,
 "title": "Site languages and translation",
 "source": "EXA-07 v2.0",
 "lead": "Language versions, adding a language and automatic translation.",
 "outcome": "You will know what is edited separately for each language, how to add a language and how to connect automatic translation.",
 "blocks": [
  {
   "t": "h2",
   "id": "languages",
   "text": "Language versions of the site"
  },
  {
   "t": "p",
   "html": "<i>Every page has a separate version for each site language.</i>"
  },
  {
   "t": "p",
   "html": "The demo site has three languages: EN (English), UA (Ukrainian) and DE (German). Every page exists in all of them, each with its own name, address (alias), texts and active status. The structure (zones and blocks) is shared, while the texts in blocks are separate for each language."
  },
  {
   "t": "table",
   "head": [
    "What",
    "Separate for each language?"
   ],
   "rows": [
    [
     "Page name, alias, “Active”",
     "Yes (EXA-03)"
    ],
    [
     "Texts in blocks",
     "Yes: change them in each language version of the page"
    ],
    [
     "Zones and blocks (adding, deleting)",
     "No: deleting a block applies to all languages"
    ],
    [
     "Photos in the photo bank: ALT, TITLE, description",
     "Yes (EXA-08)"
    ],
    [
     "Database cards",
     "Yes: language tabs in the database (EXA-10)"
    ]
   ]
  },
  {
   "t": "h3",
   "id": "languages-switch",
   "text": "How to switch to another language"
  },
  {
   "t": "list",
   "items": [
    "“Site structure” → language tab (EN · UA · DE) → page name;",
    "the language switch in the header of the site itself (for example, “EN”);",
    "in databases and on card pages, the EN · UA · DE tabs in the top right corner."
   ]
  },
  {
   "t": "fig",
   "img": "EXA-07_S01_EN",
   "cap": "“Site structure”: language tabs"
  },
  {
   "t": "callout",
   "kind": "note",
   "html": "The site language and the platform interface language are different things. The interface language (labels of buttons and panels) is changed in the user menu (EXA-01)."
  },
  {
   "t": "h2",
   "id": "add-language",
   "text": "How to add a new site language"
  },
  {
   "t": "p",
   "html": "<i>“Sitemap” → “Add language”.</i>"
  },
  {
   "t": "p",
   "html": "A new language is added for the whole site: every page gets a version in that language. That is why this is usually done by the project administrator."
  },
  {
   "t": "steps",
   "items": [
    {
     "html": "Open the “Sitemap” and click “Add language +”. The “Create language” window opens.",
     "img": "EXA-07_S02_EN",
     "cap": "The “Create language” window"
    },
    {
     "html": "Fill in the fields (the gray hints in the fields are only examples):"
    }
   ]
  },
  {
   "t": "table",
   "head": [
    "Field",
    "What to enter",
    "Example for Polish"
   ],
   "rows": [
    [
     "“Name”",
     "Short name of the language, as in the language switch",
     "PL"
    ],
    [
     "“Slug”",
     "The part of the address of pages in this language",
     "pl → /pl/…"
    ],
    [
     "“Full name”",
     "The name of the language in that language",
     "Polski"
    ],
    [
     "“Language code”",
     "Two-letter code under the ISO 639-1 standard",
     "pl"
    ],
    [
     "“Priority”",
     "The order of the language among the others",
     "4"
    ],
    [
     "“Active”",
     "Whether to show the language to visitors",
     "☐ until the content is filled in"
    ]
   ]
  },
  {
   "t": "callout",
   "kind": "important",
   "html": "If automatic translation is set up for the project, the window lets you translate the site into the new language right away. Translation runs in the background and can take a few minutes. Always check the result before turning the language on."
  },
  {
   "t": "h2",
   "id": "auto-translate",
   "text": "Automatic translation (“Translator”)"
  },
  {
   "t": "p",
   "html": "<i>Translation via DeepL or OpenAI, using your key.</i>"
  },
  {
   "t": "p",
   "html": "<b>Automatic translation</b> translates the site’s texts using an external service. It is set up in “Menu” → “Translator” (the “Automatic translation” screen)."
  },
  {
   "t": "fig",
   "img": "EXA-07_S03_EN",
   "cap": "The “Automatic translation” screen"
  },
  {
   "t": "steps",
   "items": [
    {
     "html": "In “Translation service”, select DeepL or OpenAI.",
     "img": "EXA-07_S04_EN",
     "cap": "Choosing the translation service"
    },
    {
     "html": "Paste the service’s API key (for DeepL, in “DeepL API key”; you get the key at deepl.com) and click “Save settings”."
    },
    {
     "html": "Once the key is saved, the “Site content translation” section becomes available on this screen, and the block settings let you translate a single block from one language into selected languages."
    }
   ]
  },
  {
   "t": "callout",
   "kind": "important",
   "html": "The API key is linked to your company’s account with the translation service (the service may be paid). The key is provided and entered by the site owner or the project administrator. Do not send the key by email or in messengers."
  },
  {
   "t": "callout",
   "kind": "tip",
   "html": "Automatic translation is a draft. After translating, open the pages in the target language and check names, terms and buttons."
  },
  {
   "t": "callout",
   "kind": "note",
   "html": "Once the key is connected, the block “Settings” offer translation of the block into selected languages, and the “Create language” window offers translation of the whole site into the new language. If you do not have these options, the key has not been connected yet: contact the project administrator."
  }
 ],
 "related": ["page-settings", "interface-texts", "seo-basics"]
}
);

/* UNVERIFIED LABELS:
   «Додати мову +» → “Add language +” (“Add language” is verified; the “+” is the button icon as in the source);
   «Алиас» → “Slug” (from ui_labels_ua_en.json; not checked on the “Create language” screen in EN);
   «UA» (site language switch example) → “EN” (example adapted to the English site version). */

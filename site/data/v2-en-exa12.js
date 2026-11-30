/* EXA-12 "Checking and publishing" — EN v2.0 (30.11.2026), translated from UA v2.x. */
HC.en.articles.push(
{
 "slug": "publish-model",
 "cat": "publish",
 "level": 2,
 "title": "Checking and publishing",
 "source": "EXA-12 v2.0",
 "lead": "There is no separate “Publish” button: activity switches decide everything.",
 "outcome": "You will know what visitors see and check a page before showing it.",
 "blocks": [
  {
   "t": "h2",
   "id": "publish-model",
   "text": "When visitors see your changes"
  },
  {
   "t": "p",
   "html": "Changes on the platform are saved automatically. What visitors see on the site is determined by three switches:"
  },
  {
   "t": "table",
   "head": [
    "What",
    "Visible to visitors when…",
    "Where to switch"
   ],
   "rows": [
    [
     "Page (in a given language)",
     "“Active” / the eye is on",
     "“Sitemap” or “Edit page” (EXA-03)"
    ],
    [
     "Block",
     "the block is enabled (the “Disable” button is shown)",
     "the selected block, left button panel (EXA-04)"
    ],
    [
     "Zone",
     "the zone is not disabled in “Zone settings”",
     "zone bar → ⚙ (EXA-04)"
    ],
    [
     "Database card",
     "the card is enabled",
     "database → card → eye (EXA-10)"
    ]
   ]
  },
  {
   "t": "callout",
   "kind": "important",
   "html": "Text in an enabled block on an active page changes on the site as soon as you leave the field. Make big changes in a new disabled block or on an inactive page, and then enable it."
  },
  {
   "t": "h2",
   "id": "hidden-content",
   "text": "“Show hidden”"
  },
  {
   "t": "p",
   "html": "<i>Shows or hides disabled blocks in the workspace.</i>"
  },
  {
   "t": "p",
   "html": "The “Show hidden” switch in the left panel is on by default: disabled blocks are shown faded so that you can edit them. Turn the switch off — and disabled blocks disappear from the workspace."
  },
  {
   "t": "gallery",
   "items": [
    {
     "img": "EXA-12_S01_EN",
     "cap": "“Show hidden” is on: the faded disabled Hero block is visible"
    },
    {
     "img": "EXA-12_S02_EN",
     "cap": "The switch is off: the disabled block is not visible"
    }
   ]
  },
  {
   "t": "callout",
   "kind": "note",
   "html": "The switch affects only your own view in the workspace. It does not publish anything and does not hide anything from visitors."
  },
  {
   "t": "h2",
   "id": "publish-check",
   "text": "Checklist before you show a page"
  },
  {
   "t": "p",
   "html": "<i>Five minutes of checking will save hours of fixes.</i>"
  },
  {
   "t": "check",
   "title": "Check the page",
   "items": [
    "Texts are free of mistakes in every language where the page is active.",
    "All needed blocks are enabled; drafts are disabled or deleted.",
    "Photos have ALT text; good “Mobile image” versions are selected for smartphones.",
    "Mobile view: texts are not cut off, spacing is even.",
    "“Open a new tab as a visitor”: there are no extra blocks.",
    "The page name and alias are correct; the needed checkboxes “Show in the main navigation menu” / “in the footer” are set.",
    "The page is enabled (“Active”) in the needed languages.",
    "The address opens in an incognito window (without logging in).",
    "If the address changed, a redirect from the old one has been added."
   ]
  },
  {
   "t": "gallery",
   "items": [
    {
     "img": "EXA-12_S03_EN",
     "cap": "Checking without logging in: the active page opens"
    },
    {
     "img": "EXA-12_S04_EN",
     "cap": "An inactive language version without logging in — a 404 page"
    }
   ]
  }
 ],
 "related": [
  "page-settings",
  "visitor-preview"
 ]
}
);
/* UNVERIFIED LABELS: «Опублікувати» → “Publish” (no such button exists; generic word); «Мобільні зображення» → “Mobile image” (images.mobile_image is singular; the exact field label in the image settings not confirmed); «Показувати в основному навігаційному меню» → “Show in the main navigation menu” (not in the labels file); «у футері» → “in the footer” (not in the labels file); «Вимкнути» (block button) → “Disable” (common.disable; block-specific label is “Disable block”). */

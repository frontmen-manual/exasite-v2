/* EXA-09 "Addresses and redirects" — EN v2.0 (30.11.2026), translated from UA v2.x. */
HC.en.articles.push(
{
 "slug": "page-urls",
 "cat": "seo",
 "level": 2,
 "title": "Page addresses and redirects",
 "source": "EXA-09 v2.0",
 "lead": "The page alias and sending visitors from old addresses to new ones.",
 "outcome": "You will change a page address without losing visitors and add a redirect of the right type.",
 "blocks": [
  {
   "t": "h2",
   "id": "page-urls",
   "text": "Page address (alias)"
  },
  {
   "t": "p",
   "html": "<i>Address = domain + language + alias.</i>"
  },
  {
   "t": "p",
   "html": "A page address looks like <code>https://your-site/en/our-services/</code>: after the domain comes the language alias (<code>en</code>), then the page alias. An <b>alias</b> is the short Latin-letter name of the page in the address. The platform creates it from the page name when you create the page (for example, “Our services” → <code>our-services</code>)."
  },
  {
   "t": "p",
   "html": "You can change the alias in “Sitemap” → ✎ “Edit page” → the “Slug” field for the language you need (EXA-03)."
  },
  {
   "t": "fig",
   "img": "EXA-03_S02_EN",
   "cap": "The “Slug” field in the page form"
  },
  {
   "t": "callout",
   "kind": "tip",
   "html": "Write the alias in Latin letters, in lowercase, with words separated by hyphens: <code>our-services</code>, not <code>Our Services</code>."
  },
  {
   "t": "callout",
   "kind": "important",
   "html": "Changed the alias of a page that was already published? Add a redirect from the old address to the new one so that old links and search engines don’t lead to a 404 page."
  },
  {
   "t": "h2",
   "id": "redirects",
   "text": "Redirects: “301 from old to new” and “Use old URL”"
  },
  {
   "t": "p",
   "html": "<i>A redirect automatically sends a visitor from one address to another.</i>"
  },
  {
   "t": "p",
   "html": "A <b>redirect</b> is a rule: “address A is opened — show address B”. You need it when a page was renamed or moved, or when the site moved to Exasite from an old system and the old addresses must keep working. Open “Menu” → “Redirects”."
  },
  {
   "t": "fig",
   "img": "EXA-09_S01_EN",
   "cap": "The “Redirects” screen: the list of rules and the “Add redirect” button"
  },
  {
   "t": "h3",
   "id": "redirects-types",
   "text": "Which type to choose"
  },
  {
   "t": "table",
   "head": [
    "Type",
    "What happens",
    "When to choose it"
   ],
   "rows": [
    [
     "“301 from old to new” (shown as “301” in the list)",
     "The visitor opens the “Redirect from” address → they are sent to the “Redirect to” address. The browser address bar shows the new address. Search engines replace the old address with the new one.",
     "The page was renamed or moved, and the old address is no longer needed."
    ],
    [
     "“Use old URL” (shown as “URL” in the list)",
     "The page opens at the “Redirect from” address and shows the content of the “Redirect to” page. The source address is treated as the main one: if you open the target address, the platform sends you to the source.",
     "The site was moved to Exasite, and the old page addresses must be kept exactly as they were."
    ]
   ]
  },
  {
   "t": "example",
   "html": "For example, on a dental clinic’s old site the service page had the address <code>/en/teeth-whitening/</code>, and on the platform it is <code>/en/our-services/</code>. A “Use old URL” rule with the source <code>/en/teeth-whitening/</code> and the target <code>/en/our-services/</code> keeps the old address working, and it becomes the main one."
  },
  {
   "t": "callout",
   "kind": "note",
   "html": "The explanation under the “Use old URL” option in the platform window is currently worded inaccurately. Rely on the description above — it was checked on test addresses."
  },
  {
   "t": "h3",
   "id": "redirects-add",
   "text": "How to add a redirect"
  },
  {
   "t": "steps",
   "items": [
    {
     "html": "Click “Add redirect +”. The “Add redirect” window opens."
    },
    {
     "html": "In “Redirect from”, paste the address to send visitors from; in “Redirect to”, the address to send them to. You can enter an address without the domain, for example <code>/en/services/</code>.",
     "img": "EXA-09_S02_EN",
     "cap": "A “301 from old to new” redirect"
    },
    {
     "html": "Select the “Type” and click the checkmark. The rule appears in the list with its type, source and target.",
     "img": "EXA-09_S03_EN",
     "cap": "“Use old URL” selected"
    }
   ]
  },
  {
   "t": "h3",
   "id": "redirects-manage",
   "text": "Edit, disable, delete"
  },
  {
   "t": "p",
   "html": "Hover over a rule in the list: “Toggle Status” (turns the rule on or off), “Edit” and “Delete” appear. Deleting needs confirmation (“Delete this redirect?”)."
  },
  {
   "t": "gallery",
   "items": [
    {
     "img": "EXA-09_S04_EN",
     "cap": "A rule in the list and the action buttons on hover"
    },
    {
     "img": "EXA-09_S05_EN",
     "cap": "The “Delete redirect” window"
    }
   ]
  },
  {
   "t": "h3",
   "id": "redirects-check",
   "text": "How to check"
  },
  {
   "t": "p",
   "html": "Open the “Redirect from” address in an incognito window. For “301 from old to new”, the browser address bar should show the target address. For “Use old URL”, the source address stays in the address bar, and the page shows the content you need."
  }
 ],
 "related": [
  "page-settings"
 ]
}
);
/* UNVERIFIED LABELS: «Додати редірект +» → “Add redirect +” (button text “Add redirect” is verified; the “+” icon is as in UA); «Стандартний 301» → “301 from old to new” (verified full dropdown label; short list label “301”); «Канонічний URL» → “Use old URL” (verified full dropdown label; short list label “URL”); «Аліас» (page form) → “Slug” (verified, pages.page_slug); example URLs /en/teeth-whitening/, /en/services/ — illustrative, not site texts. */

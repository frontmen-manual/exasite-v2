/* EXA-11 "Users, roles and settings" — EN v2.0 (30.11.2026), translated from UA v2.x. */
HC.en.articles.push(
{
 "slug": "users-roles",
 "cat": "users",
 "level": 2,
 "title": "Users and settings",
 "source": "EXA-11 v2.0",
 "lead": "Who works on the platform, and the general site parameters.",
 "outcome": "You will add a colleague and know what is set up in “Settings”.",
 "blocks": [
  {
   "t": "h2",
   "id": "users-roles",
   "text": "Users"
  },
  {
   "t": "p",
   "html": "<i>Each person works under their own login.</i>"
  },
  {
   "t": "p",
   "html": "The list of users opens from the user menu (role and login at the top right) → “Admin panel users”. Here you can see each user’s “Login”, “E-mail” and “Role”; there is also a search."
  },
  {
   "t": "fig",
   "img": "EXA-11_S01_EN",
   "cap": "“Admin panel users”"
  },
  {
   "t": "h3",
   "id": "users-roles-add",
   "text": "How to add a user"
  },
  {
   "t": "steps",
   "items": [
    {
     "html": "Click “Add user +”. The “Create admin panel user” window opens.",
     "img": "EXA-11_S02_EN",
     "cap": "The “Create admin panel user” window"
    },
    {
     "html": "Enter the “Login”, “Password” and “Repeat the password”. Click the checkmark."
    },
    {
     "html": "Give your colleague the login, and send the password through a separate secure channel. Ask them to change the password after the first login, if that is the practice in your company."
    }
   ]
  },
  {
   "t": "p",
   "html": "Hover over a user in the list: “Toggle Status” (turn access on or off), “Edit”, “Delete”."
  },
  {
   "t": "fig",
   "img": "EXA-11_S03_EN",
   "cap": "Action buttons next to a user"
  },
  {
   "t": "h2",
   "id": "settings",
   "text": "Project settings"
  },
  {
   "t": "p",
   "html": "<i>“Menu” → “Settings”: shared parameters for the whole site.</i>"
  },
  {
   "t": "p",
   "html": "The “Settings” screen applies to the whole site. Change it carefully, preferably together with your project manager. Changes are saved with the “Save” button at the bottom of the screen."
  },
  {
   "t": "fig",
   "img": "EXA-11_S04_EN",
   "cap": "“Settings”: “Admin panel settings”"
  },
  {
   "t": "table",
   "head": [
    "Section",
    "Fields",
    "What for"
   ],
   "rows": [
    [
     "“Admin panel settings”",
     "“Admin panel language”, “Logo name” (“Used instead of the logo”)",
     "The default platform interface language; a text name instead of the logo."
    ],
    [
     "“Social networks”",
     "YouTube, LinkedIn, X (Twitter) and others",
     "Links to the company’s social media pages (shown where the site design provides for them)."
    ],
    [
     "“Connecting third-party services”",
     "“Code in the page head (HEAD)”, “Code at the start of the page (BODY)”, “Code at the end of the page (BODY)”",
     "Code for analytics, Meta Pixel and other services — paste it into the field named in the service’s instructions."
    ],
    [
     "“Microdata about company”",
     "“Name of the company”, “Street”, “City”, “Region”, “Zip code”, “Country”, “GEO coordinate X (longitude)”, “GEO coordinate Y (latitude)”",
     "Company data for search engines."
    ],
    [
     "“Recaptcha”",
     "“Recaptcha key”, “Recaptcha secret key”",
     "Protects the site forms from spam."
    ],
    [
     "“Two-factor authentication (2FA)”",
     "“Enable 2FA via email code (admin panel)”, “Code lifetime, minutes”, “Number of code characters for 2FA”",
     "An additional code sent by email when you log in to the platform."
    ]
   ]
  },
  {
   "t": "gallery",
   "items": [
    {
     "img": "EXA-11_S05_EN",
     "cap": "“Social networks” and “Connecting third-party services”"
    },
    {
     "img": "EXA-11_S06_EN",
     "cap": "“Recaptcha” and “Two-factor authentication (2FA)”"
    }
   ]
  },
  {
   "t": "callout",
   "kind": "important",
   "html": "If an added script uses cookies (analytics, an advertising pixel), contact your developer to set up cookie tracking and, if needed, run the script only with the visitor’s consent (GDPR requirements). This advice is also shown on the screen itself."
  },
  {
   "t": "callout",
   "kind": "tip",
   "html": "Keys (Recaptcha, translation services) are entered by the site owner or the project administrator. Don’t send them by email or in messengers."
  }
 ],
 "related": [
  "login",
  "spacing-settings"
 ]
}
);
/* UNVERIFIED LABELS: «Додати користувача +» → “Add user +” (button “Add user” verified; “+” icon as in UA). Note: “Admin panel users”, “Create admin panel user”, “Admin panel settings”, “Admin panel language”, “Enable 2FA via email code (admin panel)” are the exact EN interface labels from ui_labels_ua_en.json, kept in quotes as labels only. */

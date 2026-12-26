SUSMA'S BEAUTY ACADEMY & MAKEUP STUDIO - WEBSITE

SEE IT ON YOUR COMPUTER
Unzip first. Open the "website" folder and double-click index.html.

FOLDERS
website/                 The finished site. Upload this folder.
  index.html             Home
  bridal.html            Packages and services
  academy.html           Courses
  gallery.html           Photos
  about.html             About Susma
  contact.html           Booking form, calendar and map
  404.html               Shown when a link is wrong (works only online)
  _headers               Settings for Cloudflare
  assets/css             Design
  assets/js/config.js    PRICES, PHONE NUMBERS, OFFER, GOOGLE RATING
  assets/js              Animation, calendar and booking (main.js, veil.js)
  assets/img             Photos and logo
  assets/video           Hero videos
  assets/fonts           Fonts

Everything below is for the developer. Do not upload it.
src/                     What the site is built from
  site.mjs               Domain, Google links, opening hours, menu
  pages/                 One file per page (home.mjs becomes index.html)
  components/            Parts used on the pages: menu and footer (layout.mjs), reviews, packages...
  data/                  Lists: courses, gallery photos, videos, reviews, photo sizes
  css/style.css          Design
  js/                    Animation, calendar and booking
scripts/build.mjs        Turns src/ into website/
package.json             Tools the build needs
vercel.json              Settings for Vercel hosting

CHANGE PRICES, PHONE NUMBERS OR THE OFFER
Open website/assets/js/config.js in Notepad or VS Code, edit, save, upload again.
Example: diamond: null shows "Ask price". diamond: 25000 shows "From Rs. 25,000".
The offer bar hides itself after its end date.
If a phone number changes, change it in src/components/layout.mjs, src/pages/home.mjs
and src/pages/contact.mjs too, because it is also written on the pages. Then build again.
If opening hours change, change them in src/site.mjs and in openingHours in src/components/layout.mjs.

PUT IT ONLINE (free, Cloudflare Pages)
1. Create a free account at dash.cloudflare.com
2. Open Workers & Pages, create a Pages project, and choose to upload files directly.
3. Upload the "website" folder. You get a free .pages.dev link.
4. Add the real domain under Custom domains.

BEFORE THE REAL LAUNCH
- In src/site.mjs, write the domain in SITE='' and build again. This makes sitemap.xml
  and the picture shown when the link is shared.

CHANGE TEXT OR LAYOUT
1. Install Node.js from nodejs.org
2. Open a terminal in this folder (the one with package.json) and run:  npm install
3. Edit src/pages (text), src/data (lists), src/css/style.css (design) or src/js/main.js (behaviour)
4. Run:  npm run build
5. To see it in the browser, run:  npm run preview
Do not edit the html files, main.js, veil.js or style.css inside "website". Building replaces them.
config.js, photos and videos are safe to edit there.

GOOD TO KNOW
- The Nepali calendar works until the end of 2085 BS (April 2029).
- Bookings open in WhatsApp. Nothing is stored on the website.
- Videos in "Watch her work" open on YouTube when viewed from your computer, and play in a
  pop-up when the site is online.

Fonts: Marcellus and Hanken Grotesk (SIL Open Font License).

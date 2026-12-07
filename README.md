<div align="center">

# Far *Afield*

**Slow travel, told well.**

An editorial travel journal with in-depth guides to six destinations on six continents.
It is written and designed like a print travel magazine and built as a fast static site with no framework.

![HTML5](https://img.shields.io/badge/HTML5-semantic-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-grid%20%2B%20custom%20properties-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![No build step](https://img.shields.io/badge/build%20step-none-2C5A4C)
![WCAG AA](https://img.shields.io/badge/contrast-WCAG%20AA-A3431C)

![The Far Afield homepage: a full-screen photo of Cathedral Cove with the headline "New Zealand, at the edge of the map"](docs/screenshots/home.jpg)

</div>

---

## Contents

- [About the project](#about-the-project)
- [Features](#features)
- [The destinations](#the-destinations)
- [Screenshots](#screenshots)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [How a destination page is built](#how-a-destination-page-is-built)
- [Design system](#design-system)
- [Adding photos](#adding-photos)
- [Editing content](#editing-content)
- [Deploying](#deploying)
- [Accessibility](#accessibility)
- [Browser support](#browser-support)
- [Roadmap](#roadmap)
- [Credits](#credits)
- [License](#license)

---

## About the project

*Travel Blog 2024* started as a one-destination site about New Zealand: its landscapes, Māori culture and food. It has been
redesigned as **Far Afield**, a slow-travel journal in the spirit of magazines like *Condé Nast Traveler* and *Afar*.
New Zealand is still the cover story, and five more destinations join it, one on each of the other inhabited continents.

The redesign covers three things:

1. **A premium editorial look:** a high-contrast display serif, warm paper tones, generous whitespace and large photography.
2. **Wider coverage:** six destinations instead of one, with shared Culture and Food sections across all of them.
3. **A solid layout:** one 12-column grid, a consistent spacing scale, the same structure on every destination page, and
   responsive behaviour on phones, tablets and desktops.

There is no framework, no bundler and nothing to install. The site is plain HTML, one stylesheet (`styles.css`) and one small script
(`js/main.js`, about 180 lines). Open `index.html` and it runs.

## Features

**Editorial design**
- Fraunces, a variable display serif with optical sizing, paired with Inter for text and interface.
- A fluid type scale (`clamp()`) that runs from 13 px captions to 100 px cover headlines.
- A warm paper-and-ink palette, with an accent colour for each destination.
- Hero photographs with gradient scrims, so the text on top stays readable on any image.

**Content**
- **6 destination guides**, each with quick facts, an introduction, a 5-photo gallery, **5 highlights** with insider tips, a day-by-day itinerary and **6 practical tips**.
- **15 culture stories** and **17 food stories** from all six destinations, which you can filter by place.
- A **"When to go" planner**: a month-by-month table that compares the best season for every destination.

**Interaction**
- A header that is transparent over hero images, turns solid once you scroll and hides while you scroll down.
- A full-screen mobile menu that moves keyboard focus into it and closes with Esc.
- Filter chips for trip style (Nature, Coast, Culture, Food) and destination, with shareable links such as `culture.html?from=kyoto`.
- A gallery lightbox with keyboard navigation (← → Esc).
- Smooth reveal-on-scroll animations, switched off automatically for people who prefer reduced motion.

**Resilience**
- **Designed photo placeholders:** if a photo is missing, its frame shows a duotone pattern in the destination's colours with the photo's caption. The site looks finished before every photo is in.
- **Progressive enhancement:** without JavaScript, every page still reads top to bottom with all content visible.

## The destinations

| | Destination | Region | Best time | Itinerary | Highlights |
|---|---|---|---|---|---|
| 🌿 | **[New Zealand](destinations/new-zealand.html)**, Aotearoa | Oceania | Nov–Mar | Ten days, two islands | Cathedral Cove · Franz Josef Glacier · Queenstown · Canterbury Museum · Fiordland National Park |
| ⛩️ | **[Kyoto](destinations/kyoto.html)**, Japan | Asia | Late Mar–Apr · Nov | Four days in Kyoto | Fushimi Inari Taisha · Arashiyama · Kinkaku-ji · Higashiyama & Gion · Nishiki Market |
| 🍋 | **[Amalfi Coast](destinations/amalfi-coast.html)**, Italy | Europe | May–Jun · Sep | Four days on the coast | Positano · Path of the Gods · Amalfi town · Ravello · The coast by boat |
| 🏔️ | **[Cusco & the Sacred Valley](destinations/sacred-valley.html)**, Peru | South America | May–Sep | Five days in the Andes | Machu Picchu · Cusco · Ollantaytambo · Moray & Maras · Pisac |
| 🕌 | **[Marrakech](destinations/marrakech.html)**, Morocco | Africa | Mar–May · Oct–Nov | Four days in Marrakech | Jemaa el-Fnaa · The souks · Ben Youssef Madrasa · Bahia Palace · Jardin Majorelle |
| 🌼 | **[Oaxaca](destinations/oaxaca.html)**, Mexico | North America | Oct–Nov · Jul | Five days in Oaxaca | Santo Domingo de Guzmán · Monte Albán · Mercado 20 de Noviembre · Hierve el Agua · Mezcal country |

## Screenshots

**Destination cards.** Each destination has its own colour. Until you add the real photos, each frame shows a designed placeholder.

![The homepage destination grid: cards for Kyoto, Amalfi Coast, Cusco & the Sacred Valley, Marrakech and Oaxaca](docs/screenshots/destinations.jpg)

**Gallery.** Every destination page has a five-photo gallery that opens in a lightbox.

![The New Zealand gallery: kapa haka performers, an aurora over mountains, a hongi greeting, a carved meeting house and roast lamb](docs/screenshots/gallery.jpg)

**When to go.** The seasonal planner on the Destinations page.

![A month-by-month table showing the best, good and off-season months for all six destinations](docs/screenshots/planner.jpg)

**On mobile.** The homepage, the full-screen menu and a destination hero.

![Three phone screens: the homepage hero, the open navigation menu and the Kyoto guide](docs/screenshots/mobile.jpg)

## Getting started

### 1. Get the code

```bash
git clone https://github.com/Kortzyy/Travel-Blog-2024.git
cd Travel-Blog-2024
```

### 2. Preview it

Pick one of these:

| Option | Command / action | Then open |
|---|---|---|
| Just open it | Double-click `index.html` | — |
| Python (macOS / Linux) | `python3 -m http.server 8000` | http://localhost:8000 |
| Python (Windows) | `py -m http.server 8000` | http://localhost:8000 |
| Node.js | `npx serve .` | the URL it prints |
| VS Code | Install the **Live Server** extension, right-click `index.html` → *Open with Live Server* | opens automatically |

A local server is recommended over double-clicking, because some browsers restrict `file://` pages. The fonts load from
Google Fonts, so you need an internet connection to see the real typefaces. Offline, the site falls back to Georgia and system fonts.

## Project structure

```
Travel-Blog-2024/
├── index.html                  Home: New Zealand cover story, destination cards, food & culture features
├── destination.html            All destinations, trip-style filters and the "When to go" planner
├── destinations/
│   ├── new-zealand.html        One guide per destination, all with the same structure
│   ├── kyoto.html
│   ├── amalfi-coast.html
│   ├── sacred-valley.html
│   ├── marrakech.html
│   └── oaxaca.html
├── culture.html                15 culture stories, filterable by destination
├── food.html                   17 food stories, filterable by destination
├── about.html                  About the journal and how it's written
├── styles.css                  The whole design system: tokens → layout → components
├── js/
│   └── main.js                 Header, mobile menu, reveal, filters, lightbox, photo placeholders
├── images/
│   ├── new-zealand/            Optimised WebP photos used by the site
│   ├── kyoto/                  README.md shot list (add your photos here)
│   ├── amalfi-coast/           README.md shot list
│   ├── sacred-valley/          README.md shot list
│   ├── marrakech/              README.md shot list
│   ├── oaxaca/                 README.md shot list
│   ├── about/                  README.md (your portrait)
│   └── *.jpg / *.png / *.webp  Original 2024 photos (no longer used; safe to delete)
├── docs/
│   ├── DESIGN-SYSTEM.md        Colours, type, grid, components, motion and accessibility notes
│   └── screenshots/            Images used in this README
├── favicon.svg
└── README.md
```

## How a destination page is built

Every guide uses the same sections, in the same order, with the same class names. Copy one page to make the next.

| # | Section | What it contains |
|---|---|---|
| 1 | **Hero** | Full-bleed photo, breadcrumb, region, title and a one-line standfirst |
| 2 | **Quick facts** | Best time, ideal stay, currency, languages |
| 3 | **Introduction** | Three paragraphs with a drop cap, beside an "In this guide" table of contents |
| 4 | **Gallery** | Five photos (one large, four small), opening in a lightbox |
| 5 | **Highlights** | Five places in alternating image/text rows, each with a location line and an insider tip |
| 6 | **Itinerary** | A day-by-day plan |
| 7 | **Practical tips** | Six cards (when to go, getting there, getting around, where to stay, money, etiquette), then links to the destination's culture and food stories |
| 8 | **Previous / next** | Links to the neighbouring guides |

## Design system

The full reference is in **[docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md)**. In short:

**Colour.** Every value is a CSS custom property at the top of `styles.css`.

| Token | Hex | Role |
|---|---|---|
| `--paper` | `#F7F3EC` | Page background |
| `--ink` | `#1A1916` | Headings and primary text (15.9 : 1 on paper) |
| `--ink-soft` | `#46423B` | Body copy (9.0 : 1) |
| `--muted` | `#655F55` | Captions and metadata (5.7 : 1) |
| `--accent` | `#A3431C` | Terracotta for eyebrows, links and buttons (5.6 : 1) |
| `--night` | `#14201E` | Footer and mobile menu |
| `--gold` | `#D4B27A` | Accent on dark backgrounds only |

Each destination also has its own accent (`[data-dest="kyoto"]` and so on): fern green for New Zealand, lacquer red for Kyoto,
sea blue for the Amalfi Coast, adobe for the Sacred Valley, rose-city red for Marrakech and bougainvillea for Oaxaca.

**Typography.** Fraunces (display, weights 300–450, italics for emphasis) and Inter (text and UI, 400–600). Body text is set at
16–17 px with a 1.65 line height and lines of about 66 characters.

**Layout.** A 12-column grid inside a container up to 1320 px wide, with fluid 20–40 px gutters. It's mobile-first with breakpoints at
**640 px** (2 columns), **860 px** (desktop navigation), **900 px** (split layouts) and **1024 px** (3 columns).

**Motion.** Elements rise 28 px and fade in over 700 ms, staggered within grids. Images zoom slowly on hover and link underlines draw in.
All of it turns off when the visitor has reduced motion enabled.

## Adding photos

New Zealand already uses real photos. The other five destinations have **photo slots** waiting for yours:

| Folder | Photos needed |
|---|---|
| `images/kyoto/` | 15 |
| `images/amalfi-coast/` | 15 |
| `images/sacred-valley/` | 15 |
| `images/marrakech/` | 15 |
| `images/oaxaca/` | 17 |
| `images/about/` | 1 (your portrait) |

1. Open the folder's `README.md`. It lists every **exact filename** (for example `hero.jpg`, `fushimi-inari.jpg`), what the photo
   should show, and the size to export it at.
2. Save your photo with that exact name, in lowercase. Each file then appears on the site automatically. There's no code to change.
3. Keep each file under about **400 KB** by exporting JPEGs at about 80% quality. [Squoosh](https://squoosh.app) is a free tool for this.
   If you'd rather use WebP, change the file extension in the HTML as well.

Use your own photos, or photos whose licence allows reuse (for example from Unsplash or Pexels, or Creative Commons with attribution).
If a licence asks for credit, add it to the [Credits](#credits) section below.

## Editing content

| To change… | Do this |
|---|---|
| Any text | Edit the HTML file directly. Each part of a page is its own labelled `<section>`, with the same classes on every page. |
| The masthead name | Search and replace `Far <em>Afield</em>` (the wordmark) and `Far Afield` (titles and text). |
| Colours, fonts, spacing | Change the tokens at the top of `styles.css`. |
| A destination's accent | Edit its `[data-dest="…"]` rule in section 1 of `styles.css`. |

### Adding a seventh destination

1. Copy `destinations/kyoto.html` to `destinations/your-place.html` and rewrite the text.
2. Set `data-dest="your-place"` on the page's `<body>`, then add a matching colour theme in `styles.css`:
   ```css
   [data-dest="your-place"] { --dest-ink: #2B5D7A; --ph-a: #13324A; --ph-b: #3C7BA0; }
   ```
   Keep `--dest-ink` at **6 : 1 contrast or better** against `#F7F3EC`. You can check it with [WebAIM's contrast checker](https://webaim.org/resources/contrastchecker/).
3. Create `images/your-place/` for the photos.
4. Add a card to `index.html` and `destination.html`, and a row to the "When to go" table.
5. Update the previous/next links on the neighbouring guides.

## Deploying

The site is static, so any static host works.

**GitHub Pages (free):**

1. Push your changes to the `main` branch.
2. On GitHub, open **Settings → Pages**.
3. Under *Build and deployment*, set **Source** to *Deploy from a branch*, then choose **`main`** and **`/ (root)`**, and click **Save**.
4. After a minute or two the site is live at `https://kortzyy.github.io/Travel-Blog-2024/`.

Every link is relative, so the site works inside the `/Travel-Blog-2024/` sub-path with no changes.

**Netlify or Vercel:** import the repository, leave the build command empty and set the publish directory to the root (`.`).

## Accessibility

Accessibility was built in from the start, not added afterwards:

- A **skip link**, proper landmarks (`header`, `nav`, `main`, `footer`), exactly **one `h1` per page** and a breadcrumb `nav` on guides.
- **WCAG AA contrast** for every text and background pair. Hero text always sits on a gradient scrim.
- A visible **focus ring** (`:focus-visible`) on everything you can interact with.
- **Touch targets of at least 44 px** for nav links, filter chips, buttons and tags.
- **Mobile menu** with `aria-expanded` and focus management. Esc closes it and returns focus to the button.
- **Filters** use `aria-pressed` and announce the result count through a live region.
- **Lightbox** is a native `<dialog>` with arrow-key navigation, Esc to close and focus returned to the thumbnail.
- The **season planner** is a real `<table>` with header scopes, and every coloured dot has a text label for screen readers.
- Every image has descriptive **alt text**, and decorative images use an empty `alt`.
- `prefers-reduced-motion` is respected throughout.

## Browser support

The site works in the current versions of **Chrome, Edge, Firefox and Safari** on desktop, and in **Safari on iOS 15.4+** and
**Chrome on Android**. It uses CSS Grid, custom properties, `clamp()`, `svh` units, `<dialog>` and `IntersectionObserver`. Newer
details such as `text-wrap: balance` and `:has()` are enhancements: older browsers ignore them, and nothing breaks.

## Roadmap

- [ ] Add photos for Kyoto, the Amalfi Coast, the Sacred Valley, Marrakech and Oaxaca
- [ ] Add a portrait for the About page
- [ ] Remove the unused original images from the root of `images/`
- [ ] Publish with GitHub Pages
- [ ] Ideas: a search box, a newsletter sign-up, a map of all six destinations, a dark theme

## Credits

- **Typefaces:** [Fraunces](https://fonts.google.com/specimen/Fraunces) by Undercase Type and
  [Inter](https://fonts.google.com/specimen/Inter) by Rasmus Andersson, both under the SIL Open Font License, served by Google Fonts.
- **New Zealand photography:** carried over from the original 2024 version of this site. Before publishing, confirm that you
  have the right to use each image, and replace any you don't.
- `images/nzmap.webp` carries an "© Encyclopaedia Britannica" credit. It isn't used on the site, and shouldn't be published without a licence.
- **Travel details** such as opening hours, closures, prices and seasons change. The guides were checked when they were written, but
  always confirm with official sources before you travel.

## License

The repository doesn't have a licence file yet, so by default the code and writing are **all rights reserved**. If you'd like
others to reuse the code, add a `LICENSE` file (MIT is a common choice for website code). Photo rights stay with their owners
whatever licence you choose.

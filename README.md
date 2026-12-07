# Far Afield — Travel Blog

An editorial travel journal covering six destinations on six continents. It's a static site of plain HTML, one stylesheet and one small script, with no build step and no framework.

| Destination | Region | Page |
|---|---|---|
| New Zealand | Oceania | `destinations/new-zealand.html` |
| Kyoto | Asia | `destinations/kyoto.html` |
| Amalfi Coast | Europe | `destinations/amalfi-coast.html` |
| Cusco & the Sacred Valley | South America | `destinations/sacred-valley.html` |
| Marrakech | Africa | `destinations/marrakech.html` |
| Oaxaca | North America | `destinations/oaxaca.html` |

## Structure

```
index.html              Home: cover-story hero (New Zealand) + destination card grid
destination.html        All destinations, trip-style filters, month-by-month planner
destinations/*.html     One guide per destination (same structure on every page)
culture.html            Culture stories from every destination, filterable
food.html               Food stories from every destination, filterable
about.html              About the journal
styles.css              The whole design system (tokens → components)
js/main.js              Progressive enhancement: nav, reveal, filters, lightbox, placeholders
favicon.svg
images/<destination>/   Photos per destination (+ README.md shot list)
docs/DESIGN-SYSTEM.md   Colours, type, grid, components, accessibility notes
```

Every destination page follows the same order: **hero → quick facts → intro → gallery → five highlights → itinerary → practical tips → previous/next**.

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` directly in a browser also works.

## Adding photos

The New Zealand pages use the original photos, converted to WebP in `images/new-zealand/`.
The five new destinations have **photo slots** that you fill in. Each folder has a `README.md` listing
the exact filenames, the subject of each shot and the size to export at. Until a file exists, the slot shows a
designed duotone placeholder in that destination's colours, so the site never looks broken.

## Editing content

- **Text:** edit the HTML directly. Each section is clearly marked and uses the same classes on every page.
- **New destination:** copy an existing page in `destinations/`, change the text, add a `[data-dest="your-slug"]`
  colour theme in `styles.css` (section 1) and add the card to `index.html` / `destination.html`.
- **Masthead name:** search for `Far <em>Afield</em>` (wordmark) and `Far Afield` (titles and text).
- **Colours and type:** change the tokens at the top of `styles.css`.

## Credits

Typefaces: [Fraunces](https://fonts.google.com/specimen/Fraunces) and [Inter](https://fonts.google.com/specimen/Inter) (SIL Open Font License) via Google Fonts.

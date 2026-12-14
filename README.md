# Meratoki

The website for **Meratoki**, a Greek-Japanese fusion restaurant concept near Syntagma Square in Athens, made for Grade 12 Restaurant and Hospitality.

**Live site:** https://thatcanadiankid.github.io/Meratoki/

The site has six pages: Home, Menu, Experience, Location, About and Team. They all live in `docs/index.html`, and the part of the address after `#` (such as `#menu`) decides which page shows.

## Folder structure

```
docs/                   The website. GitHub Pages publishes this folder.
├── index.html          Markup for all six pages
├── css/
│   ├── base.css        Colours, type, header, footer and shared parts
│   ├── home.css        One stylesheet per page
│   ├── menu.css
│   ├── experience.css
│   ├── location.css
│   ├── about.css
│   └── team.css
├── js/
│   ├── menu.js         The dishes (names, prices, ingredients) and how the menu is drawn
│   └── site.js         Navigation, phone menu, map and the home page dish strip
├── img/
│   ├── brand/          Logo, lotus mark and browser icons
│   ├── food/           Dish and bread photos
│   └── team/           Uniform photos
└── .nojekyll           Tells GitHub Pages to serve the files as they are
```

## Making changes

- **A dish, price or ingredient:** edit the dish's entry in `docs/js/menu.js`. Prices are in euros.
- **A dish photo:** add the file to `docs/img/food/` and set the dish's `img` to its file name.
- **Page text:** edit `docs/index.html`. Each page is a `<section class="view">` with a comment above it naming the page.
- **Styles:** edit the page's file in `docs/css/`, or `base.css` for anything shared.

To preview, open `docs/index.html` in a browser.

## Publishing

GitHub Pages serves the site from the `main` branch's `/docs` folder (Settings → Pages → Deploy from a branch → `main`, `/docs`). Every push to `main` updates the live site.

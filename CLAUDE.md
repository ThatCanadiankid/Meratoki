# Meratoki website

## What this is
Bob is building a website for his friend Moxie. It presents Moxie's Grade 12 Restaurant and Hospitality summative, a restaurant business plan worth 100 points. The restaurant is **Meratoki**, a Greek-Japanese fusion restaurant near Syntagma Square in Athens. The site is hosted on **GitHub Pages**. The restaurant design part of the rubric (22 points) is a separate presentation, not part of the site.

This picks up from an earlier Claude chat that built and restyled the site. A preview from that chat is at https://claude.ai/artifact/3xVNFFpvsnPF8k87gGeBv6 (a snapshot; the files in `docs/` are now the real site).

## Hosting
- Repo: https://github.com/ThatCanadiankid/Meratoki (public). Site: https://thatcanadiankid.github.io/Meratoki/ once Pages is on (Settings → Pages → Deploy from a branch → `main` / `/docs`). Cloud Claude sessions can push to the repo but can't change Pages settings through the API, so Bob does that in GitHub.
- Commits use the GitHub no-reply address `119873007+ThatCanadiankid@users.noreply.github.com`, so no personal email appears in the public history.

## Rules
- The writing, recipes and designs are Moxie's graded work. Use her text as written, fixing only obvious typos and the name spelling. Ask Bob before rewriting anything.
- Spell the name **Meratoki** everywhere. The source PDFs also have Meraktoki, Meratokii and Meraki no Toki.
- Never invent content that is still missing (see "Still needed"). Leave or update its placeholder and ask Bob.
- Raise the issues under "Small fixes to raise" with Bob. Don't change them silently.
- Before calling anything done, go through `source/rubric.pdf` line by line and confirm each graded item is visible on the site.

## Folder layout
- `README.md`: the public overview of the repo (structure, how to edit, publishing). Keep it in step with this file.
- `docs/`: the published site. GitHub Pages deploys this folder (Settings → Pages → Deploy from a branch → `main` / `/docs`); it has to stay named `docs`.
  - `index.html`: markup only, for all six pages, with a `<!-- ==== PAGE ==== -->` comment above each. No inline `<style>` or `<script>` blocks; keep it that way.
  - `css/base.css`: tokens, type, buttons, bands, header and nav, page heads, footer. Then one file per page: `home.css`, `menu.css`, `experience.css`, `location.css`, `about.css` (includes the brand guide swatches), `team.css`. They load in that order.
  - `js/menu.js`: the `dishes` data and the menu renderer. `js/site.js`: nav state, phone menu, menu chips, map, home dish strip. Both are classic scripts at the end of `<body>` (not modules, so the page still works opened straight from disk), each wrapped in a `{ }` block so nothing leaks into the global scope.
  - `img/brand/`: `logo.webp` (lotus and wordmark, brand guide), `lotus.webp` (nav `.mark`, home `.hero-logo`), `favicon.png` (64px) and `apple-touch-icon.png` (180px, lotus on Ash). The logo files were trimmed from Bob's transparent PNG, with only its faint stray background pixels removed.
  - `img/food/`: every dish photo plus `milk-bread.jpg` (bread service). Menu dishes name just the file (`img:'curry.jpg'`); `menu.js` adds `img/food/`.
  - `img/team/`: the aprons and the chef jacket (a transparent WebP cut out with the PDF's mask).
  - `.nojekyll`: stops GitHub from running Jekyll on the folder.
- `source/`: Moxie's material. **Gitignored: keep it out of the public repo.**
  - `rubric.pdf`, `meratoki-business-plan.pdf`, `meratoki-menu-recipes.pdf`
  - `original-handoff.md`: the first brief, including rubric points per page.
  - Extract pictures with `pdfimages -png <file> <prefix>` (poppler-utils).

## How the site works
- **Six pages in `index.html`**, switched by the URL hash with CSS only: each page is a `<section class="view" id="...">` (`home`, `menu`, `experience`, `location`, `about`, `team`). The old Our space page (`#space`) was cut at Bob's request; old `#space` links fall back to Home. `.view:is(:target,:has(:target))` shows the current one, and Home shows when no hash matches. Links inside a page (e.g. `#mains`) keep their page open via `:has(:target)`.
- **Scripts**: `menu.js` renders the menu from the `dishes` array into the `[data-sec]` boxes; `site.js` sets `aria-current` on the nav, runs the phone menu (`#burger`), highlights the sticky menu section chips with an IntersectionObserver, drives the home page dish strip, and adds the map iframe.
- **Menu data** (`js/menu.js`): each dish in `dishes` has `sec`, `name`, `role`, `tags` (`gf`, `keto`, `vegan`, `veganopt`, `nonalc`), `img`, `desc`, `ing`, and optionally `veganOption` (a line saying how the vegan version differs; pair it with the `veganopt` tag). A `null` value plus a `...Note` field renders a "Still needed" box. `price` is a number in euros; `priceTag(d)` renders it as `€0.00`, or "Price to come" when it's missing. Claude set the prices at Bob's request (Athens city-centre levels), so Moxie may want to adjust them.
- **Placeholders** all share one look: dashed Blush border with a "Still needed" label (`.todo`, `.nophoto`, `.price.tbc`). Search `index.html` and `js/menu.js` for "Still needed" and "to come" to find them all.
- **Map** (`js/site.js`): an OpenStreetMap embed injected into `#mapbox`, skipped when the hostname contains "claude" (the Claude preview blocks other sites). The pin is on Leof. Vasilissis Amalias (37.9744, 23.73535), on the avenue itself just south of Syntagma Square by the Xenofontos junction, not on any existing building. To move it, change `marker=` and the `bbox=` around it in the iframe `src`, and the "Open a larger map" link in `index.html`.

## Design
- **Colours** (Moxie's palette): Plum `#30011E`, Ash `#FAF6E9`, Blush `#EC9192`, Dark Moss `#393313`, Sage `#656839`. CSS tokens in `:root`, with `light-dark()` for dark mode (the dark theme is a deeper plum).
- **Fonts**: Shippori Mincho B1 (display, `--display`) and Zen Kaku Gothic New (body, `--body`) from Google Fonts. Bob confirmed these stay, so the brand guide names them; no logo rules are needed either.
- **Signature device**: arch frames (`.arch`, Greek arches) and circle frames (`.round`, Japanese round windows) on photos, plus a faint seigaiha wave pattern (`--wave`) on plum bands. This was Claude's design choice, not Moxie's, so Bob may want to check she's happy with it.
- **Layout checks** done so far: 390px phone, 800px tablet and 1280px desktop, light and dark, no sideways scroll, no script errors. Phones get a full-screen nav overlay below 940px, full-width menu photos below 600px, and a sticky section chip bar on the menu.

## Still needed from Moxie
Nothing: every rubric item on the site is filled in (restaurant design is a separate presentation).

## Settled (don't reopen)
- **Restaurant design**: a separate presentation, not on the site. Don't add an Our space page back.
- **Logo**: in the nav, the home hero, the favicon and the brand guide.
- **Fonts and logo rules**: not needed; the current fonts stay.
- **Due date**: not relevant to the site.
- **Prices**: in euros, set by Claude at Bob's request; Moxie may adjust them.
- **Keto option**: Greek Stuffed Chicken (text from Bob), in Mains. The Japanese Chicken Curry is the gluten-free option only.
- **Vegan option**: Spanakorizo, with Bob's recipe change from feta to a vegan feta substitute.
- **Kids' meal**: Onigiri.
- **Vegan options** (Bob): the Greek salad and Greek pasta salad keep feta as standard and can be ordered with a vegan feta substitute instead. Everything else in both is already vegan.
- **Purin description** and **pasta salad ingredients**: from Bob.
- **Street**: Leof. Vasilissis Amalias.
- **Future development potential**: Claude's draft, approved by Bob, in the Location rationale, with two added sources (Elliniko Metro's Line 4A leaflet, Proto Thema 23 July 2026).
- **Contact**: info@meratoki.gr and 1-800-555-0123 (a fictional number from the 555-01xx range, at Bob's request for a fake 1-800 number), in the footer (under the address), at the bottom of the phone menu (`.navcontact`, hidden above 940px), and under the address on the Location page.
- **Photos**: every dish has one. Bob sent the takoyaki, stuffed chicken and Greek salad photos; the salad (a class photo) is cropped to the bowl. All three were resized to 900px and saved without metadata.

## Review notes (settled, don't raise again)
- **Fixed (Bob, 2026-12-14)**: the Greek salad ingredient list now includes the olive oil and mint its description mentions; the café logo (a coffee cup and マスタカフェ) is retouched out of `img/team/apron-feminine.jpg`, leaving a plain olive apron; the location text names Leof. Vasilissis Amalias, just south of Syntagma Square across from the National Garden, instead of "somewhere around Syntagma Square".
- **Dismissed by Bob**: the "Aerostat Handbook" name vs the cited December 2025 traffic report; the ages sentence; recipe-site watermarks on the miso, purin and stuffed chicken photos (and a photo credits line); the stuffed chicken photo showing topped rather than stuffed chicken; the bread service having one photo; and the Pages folder setting (Pages publishes the repo root, so the site is served at https://thatcanadiankid.github.io/Meratoki/docs/ and the root URL shows the README).
- Already handled earlier: the leftover recipe link in the burger section and the stray "pudding/" were left off the site.

## Rubric status
- **Done and visible**: name; logo; consistent brand elements; menu layout, section headings, ingredients and photos for every item; pricing in euros; burger, pasta, soup, salad, appetizer, dessert, drink, gluten-free, keto, vegan and kids' items; bread service photo and description; service standards, greeting, server script, protocols, special touches; location rationale and demographics with sources; map with a marker on Leof. Vasilissis Amalias; vision, mission, core values, motto; uniforms and the apron greens.
- **Covered elsewhere**: restaurant design (22 points), in Moxie's separate presentation.
- **Waiting on Moxie**: nothing.

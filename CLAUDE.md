# Meratoki website

## What this is
Bob is building a website for his friend Moxie. It presents Moxie's Grade 12 Restaurant and Hospitality summative, a restaurant business plan worth 100 points. The restaurant is **Meratoki**, a Greek-Japanese fusion restaurant near Syntagma Square in Athens. The site will be hosted on **GitHub Pages**. The due date is still unknown.

This picks up from an earlier Claude chat that built and restyled the site. A preview from that chat is at https://claude.ai/artifact/3xVNFFpvsnPF8k87gGeBv6 (a snapshot; the files in `docs/` are now the real site).

## Rules
- The writing, recipes and designs are Moxie's graded work. Use her text as written, fixing only obvious typos and the name spelling. Ask Bob before rewriting anything.
- Spell the name **Meratoki** everywhere. The source PDFs also have Meraktoki, Meratokii and Meraki no Toki.
- Never invent content that is still missing (see "Still needed"). Leave or update its placeholder and ask Bob.
- Raise the issues under "Small fixes to raise" with Bob. Don't change them silently.
- Before calling anything done, go through `source/rubric.pdf` line by line and confirm each graded item is visible on the site.

## Folder layout
- `docs/`: the published site. GitHub Pages deploys this folder (Settings → Pages → Deploy from a branch → `main` / `/docs`).
  - `index.html`: the whole site: markup, CSS and script in one file.
  - `img/`: photos taken from the PDFs (resized JPEGs; the chef jacket is a transparent WebP cut out with the PDF's mask), plus Moxie's logo: `logo.webp` (lotus and wordmark, brand guide) and `lotus.webp` (lotus only, nav `.mark` and home `.hero-logo`). Both were trimmed from Bob's transparent PNG, with only its faint stray background pixels removed.
  - `favicon.png` (64px, lotus) and `apple-touch-icon.png` (180px, lotus on Ash).
  - `.nojekyll`: stops GitHub from running Jekyll on the folder.
- `source/`: Moxie's material. **Gitignored: keep it out of the public repo.**
  - `rubric.pdf`, `meratoki-business-plan.pdf`, `meratoki-menu-recipes.pdf`
  - `original-handoff.md`: the first brief, including rubric points per page.
  - Extract pictures with `pdfimages -png <file> <prefix>` (poppler-utils).

## How the site works
- **Seven pages in one file**, switched by the URL hash with CSS only: each page is a `<section class="view" id="...">` (`home`, `menu`, `experience`, `space`, `location`, `about`, `team`). `.view:is(:target,:has(:target))` shows the current one, and Home shows when no hash matches. Links inside a page (e.g. `#mains`) keep their page open via `:has(:target)`.
- **Script** (bottom of the file): renders the menu from the `dishes` array into the `[data-sec]` boxes, sets `aria-current` on the nav, runs the phone menu (`#burger`), highlights the sticky menu section chips with an IntersectionObserver, drives the home page dish strip, and adds the map iframe.
- **Menu data**: each dish in `dishes` has `sec`, `name`, `role`, `tags` (`gf`, `keto`, `vegan`, `nonalc`), `img`, `desc`, `ing`. A `null` value plus a `...Note` field renders a "Still needed" box. `{sec:'mains', keto:true}` is the keto placeholder card. Every price currently renders `priceTag` ("Price to come"); add a `price` field per dish and render it in `.price` once Bob sends prices.
- **Placeholders** all share one look: dashed Blush border with a "Still needed" label (`.todo`, `.nophoto`, `.frame`, `.price.tbc`). Search the file for "Still needed" and "to come" to find them all.
- **Map**: an OpenStreetMap embed injected into `#mapbox`, skipped when the hostname contains "claude" (the Claude preview blocks other sites). The pin is on Syntagma Square (37.9755, 23.7348) until Moxie picks a street; change `marker=` and the `bbox=` around it in the iframe `src`, and the "Open a larger map" link.

## Design
- **Colours** (Moxie's palette): Plum `#30011E`, Ash `#FAF6E9`, Blush `#EC9192`, Dark Moss `#393313`, Sage `#656839`. CSS tokens in `:root`, with `light-dark()` for dark mode (the dark theme is a deeper plum).
- **Fonts**: Shippori Mincho B1 (display, `--display`) and Zen Kaku Gothic New (body, `--body`) from Google Fonts. **These are placeholders** until Moxie picks the brand fonts.
- **Signature device**: arch frames (`.arch`, Greek arches) and circle frames (`.round`, Japanese round windows) on photos, plus a faint seigaiha wave pattern (`--wave`) on plum bands. This was Claude's design choice, not Moxie's, so Bob may want to check she's happy with it.
- **Layout checks** done so far: 390px phone and 1280px desktop, light and dark, no sideways scroll, no script errors. Phones get a full-screen nav overlay below 940px, full-width menu photos below 600px, and a sticky section chip bar on the menu.

## Still needed from Moxie (ask Bob, one item when you reach it)
1. **Restaurant design (22 points)**: exterior building drawing, exterior signage and branding, decor and theme, tables and materials, interior colour scheme, lighting and atmosphere. The Our space page has a frame for each, with quotes from the plan where she already said something.
2. **Logo file**: done. The lotus is in the nav, the home hero and the favicon; the full logo is in the brand guide. Once the exterior drawing exists, the home hero should switch from the bread/miso photos to it.
3. **Fonts and logo rules** for the brand guide.
4. **Prices** for all 11 items (currency not decided; Athens would be euros).
5. **Keto dish**: none exists yet.
6. **Vegan option and kids' meal**: currently Spanakorizo sits in Mains and Onigiri (panda photo) in Kids, each with a "which is it?" note. The spinach rice has feta and the onigiri have fish fillings, so the vegan one may need a recipe change.
7. **Photos**: Greek salad and takoyaki.
8. **Pasta salad ingredient list** (`ing:null`).
9. **Purin description** (`desc:null`).
10. **Exact street** near Syntagma Square for the map pin.
11. **Future development potential** of the area (rubric asks for it; placeholder in the Location rationale).
12. **Due date.**

## Small fixes to raise with Bob (don't change silently)
- The text names a "2025 Aerostat Handbook", but the source list cites the airport's December 2025 passenger traffic report.
- The Greek salad description mentions olive oil and mint; its ingredient list doesn't.
- The ages sentence ("young adults aged 20–29 and more aged 40–59") reads unclearly.
- The feminine-style apron photo has another café's logo printed on it.
- The miso soup and purin photos carry recipe-site watermarks; a photo credits line would be worth adding.
- Already handled: the leftover recipe link in the burger section and the stray "pudding/" were left off the site.

## Rubric status
- **Done and visible**: name; logo; consistent brand elements (fonts pending); menu layout, section headings, ingredients (except pasta), photos (except salad, takoyaki, keto); burger, pasta, soup, salad, appetizer, dessert, drink, gluten-free items; bread service photo and description; service standards, greeting, server script, protocols, special touches; location rationale and demographics with sources; map with a marker (exact spot pending); vision, mission, core values, motto; uniforms and the apron greens.
- **Waiting on Moxie**: logo rules, pricing, keto, vegan, kids' meal (to confirm), everything on Our space, future development potential, exact map pin.

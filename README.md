# portfolio

My personal site, built as a trading card binder. A leather binder sits on a desk, opens to two pages of empty pockets, and two packs rise from the bottom of the screen. Open a pack, flip through the cards, and each one slides into the binder. Click any card for the full story.

Plain HTML, CSS and JS with no build step and no dependencies.

- `content.js` holds the copy (about, experience, projects, interests, links). Most text changes happen here.
- `index.html` holds the page, the styles, the card art (inline SVG) and the binder logic.

## Run locally

```sh
python3 -m http.server 8765
```

Then open http://localhost:8765. The binder remembers that you've opened the packs, so use the "replay" button in the top bar to see the intro again.

## Editing cards

Cards are defined in `index.html` in the `WORK` list (the Work pack) and built from `interests` in `content.js` (the Off the clock pack). Each card has a name, type, rarity (`common`, `rare` or `holo`), three "moves", tags, flavor text and an `art` key that points to an SVG scene in the `ART` object.

## Deploy

Hosted with GitHub Pages: Settings, Pages, deploy from the `main` branch, root folder. The repo is named `StephenDMay.github.io` so it also serves at https://stephendmay.github.io. The custom domain is stephenmay.dev (set by the `CNAME` file and in Settings, Pages; DNS lives at the registrar).

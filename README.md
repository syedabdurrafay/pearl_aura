# Vermeil — Fine Jewellery Website

A React + Vite site with a maroon (#550000) and gold palette, built around one
signature interaction: the hero's golden ring descends and shrinks as you
scroll, dissolving the maroon backdrop into ivory to reveal the About section
underneath.

## Run it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

The production build lands in `dist/`.

## Structure

- `src/components/Hero.jsx` — the pinned scroll sequence (ring descent + color morph)
- `src/components/RingIcon.jsx` — the hand-drawn SVG ring (gold band, garnet stone)
- `src/components/About.jsx`, `Craft.jsx`, `Collections.jsx`, `Footer.jsx` — the rest of the page
- `src/index.css` — design tokens (colors, type) and global styles

## Customizing

- Colors live as CSS variables at the top of `src/index.css` (`--maroon-deep`, `--gold`, etc.)
- Fonts: Cormorant Garamond (display), Cinzel (labels/eyebrows), Jost (body) — loaded via Google Fonts in `index.css`
- Copy, brand name ("Vermeil"), and collection categories are placeholders — swap freely in each component file

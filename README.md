# Nashqadeeye AI 🎨

From *nashqadeeye*, Somali for "designer".

A free, browser-based design editor inspired by modern design editors — built with plain HTML, CSS, and JavaScript. No build step, no sign-up, no watermarks.

Built by **Ridvvann Abdi** — Full-Stack Web Developer & Certified AI Engineer.
Portfolio: https://portfolio.geessitech.xyz/

## Features

- **Canvas presets** — Instagram Post (1080×1080), Story (1080×1920), Poster (1240×1754), YouTube Thumbnail (1280×720), Presentation (1920×1080). The artboard scales to fit your screen; export is always at full resolution.
- **Starter templates** — Bold Sale, Minimal Quote, Tech Webinar, Food Promo, and Video Thumbnail. Every template loads as fully editable elements.
- **Elements** — headings, body text, rectangles, circles, triangles, stars, lines, and uploaded images.
- **Backgrounds** — solid colors, custom two-color gradients with angle control, plus curated swatch and gradient presets.
- **Direct manipulation** — drag to move, corner handle to resize (text scales with its box), rotate handle with 45° snapping.
- **Properties panel** — fill/text color, font family, font size, bold/italic, text alignment, opacity, rotation, exact width/height.
- **Arrange** — duplicate, delete, bring forward, send backward.
- **History & zoom** — undo/redo, zoom in/out/fit.
- **Save/load** — designs persist in `localStorage`; clear canvas is undoable.
- **Export PNG** — renders text (with wrapping), shapes, images (cover-cropped), rotation, opacity, and gradients to an offscreen canvas at the full preset resolution.
- **Keyboard** — `Delete` removes, `Ctrl+Z` / `Ctrl+Y` undo/redo, `Ctrl+D` duplicates, `Ctrl+S` saves, arrow keys nudge (Shift = 10px).
- **Responsive** — panels stack below the canvas on mobile; touch dragging works via pointer events.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Deploy to Netlify

This is a static site with no build step. Drag the folder into Netlify, or connect the GitHub repo — `netlify.toml` already sets the publish directory to the project root.

## Tech

- Vanilla JavaScript (no frameworks, no dependencies)
- CSS Grid editor layout, dark professional UI
- Canvas 2D API for full-resolution export
- Pointer Events for mouse + touch dragging

## Limitations

- Fonts are system font stacks, so rendering can vary slightly between operating systems.
- Very large uploaded images may exceed `localStorage` limits when saving (export still works).
- Single-page designs only — no multi-page documents or collaboration.

## License

MIT — free to use, modify, and share.

Edited from Jon Barron's site https://jonbarron.info/

## Editing the homepage

`index.html` is generated. Edit the content and rebuild:

1. Change text, news, publications, patents or teaching in [`src/content.mjs`](src/content.mjs).
   It has the same `imagePaths` + `siteContent` structure the page always used.
2. Run `node build.mjs` (Node 18 or newer, no packages to install).
3. Commit `src/content.mjs` and the regenerated `index.html` together.

The build writes the full text into `index.html`, so the page is readable by search
engines, link previews and screen readers, and works without JavaScript. [`site.js`](site.js)
only adds the "Show all" buttons and starts and stops the looping videos.

Preview alternatives without editing the content:

```
node build.mjs --out preview.html --no-highlights      # without the research highlights row
node build.mjs --out preview.html --highlights=hover   # highlight loops play only on hover
python3 -m http.server 8000                            # then open http://localhost:8000/
```

## Images and videos

- Originals stay in `images/` (old links keep working). The page uses small copies in `images/web/`.
- A media entry is either `'images/web/x.jpg'` or `{ video: 'images/web/x.mp4', poster: 'images/web/x.jpg' }`.
  Videos in the smaller publication rows always play on hover only; add `play: 'hover'` to do the same elsewhere.
- Videos (`preload="none"`) download only when scrolled near, pause off screen, and stay on the poster for visitors
  who ask for reduced motion.
- [`tools/media/prepare_images.py`](tools/media/prepare_images.py) makes the resized stills
  (thumbnails are 400×300 for Selected Work and 240×180 elsewhere).
- [`tools/media/encode_loop.sh`](tools/media/encode_loop.sh) cuts and encodes a short muted loop with its poster.
- [`tools/media/SOURCES.md`](tools/media/SOURCES.md) records where every derived image and loop came from.

## Other pages

The tactile visualizers (`shear_vis.html`, `code_recon_*.html`, `128x128_demo.html`) are
stand-alone pages and are not affected by the build.

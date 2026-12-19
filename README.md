# مطعم الكشك — El Kushk

Static mirror of the Manus site (https://elkushk-xhta9aqb.manus.space/), hosted on GitHub Pages:
https://nourmagdy864-lang.github.io/kushk/

- `index.html`, `assets/` — the built React app, unchanged except that root-absolute
  `/manus-storage/...` paths are now relative so the app works under `/kushk/`.
- `manus-storage/` — the hero video and the dish image, copied from the original.
- `manifest.webmanifest`, `icon-*.png`, `apple-touch-icon.png` — home-screen install.
- Manus's own scripts (space editor, analytics, Plausible) were removed; the app makes no
  calls to Manus at runtime.

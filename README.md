Photography portfolio — lightweight static site

This is a small responsive photography showcase built with plain HTML/CSS/JS.

Files created
- `index.html` — main page with gallery, about, contact and lightbox
- `styles.css` — styling and responsive grid
- `script.js` — gallery data, rendering, and lightbox behavior

How to run (PowerShell)

Start a simple local server (Python required):

```powershell
# from the repository root
python -m http.server 8000
# then open http://localhost:8000/photos-portfolio/
```

Customize
- Replace image URLs in `script.js` with your own images (hosted URLs or local paths inside `/photos-portfolio/images/`).
- Update the site title and contact email in `index.html`.

Next steps (suggested)
- Add image captions, collections, or categories
- Add a contact form backend (e.g., Formspree) or integrate with email
- Add image optimization and local thumbnails

License: MIT
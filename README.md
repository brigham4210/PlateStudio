# Vanity Plate Studio

A small, dependency-free web app for mocking up US vanity license plates.

- Pick any of the 50 states (plus DC), each with its own colors and nickname slogan
- Type up to 9 characters (letters, numbers, hyphens, one optional blank)
- Adjust font size, edit the slogan, upload a logo
- Backgrounds: state style, solid color, built-in scenes, or your own image
- Save plates in your browser, group them into sections, reorder by drag or arrows
- Export the plate as a 2400 × 1200 PNG or JPG

> A mock-up for planning and fun, not an official plate design. Character limits and styles vary by state, so check with your DMV before ordering.

## Run locally

It's plain HTML, CSS and JavaScript — no build step. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

then visit http://localhost:8000.

## Deploy with GitHub Pages

1. Push this repo to GitHub.
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save.

## Project layout

| File | Purpose |
| --- | --- |
| `index.html` | Page markup |
| `styles.css` | All styles, including dark mode |
| `app.js` | State data, plate rendering, saved-plate library, image export |

## Storage

Saved plates live in the browser's `localStorage` (key `vanity-plate-studio:plates`), so they stay on the device and browser where they were made. Uploaded images are downscaled before saving to keep storage small.

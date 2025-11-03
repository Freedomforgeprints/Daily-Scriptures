# Daily Bread (NFC-friendly Bible Verse Page)

A tiny, **static** website that shows a Bible verse on every visit — perfect for **NFC keychains**.

**Live behavior**
- `?mode=random` (default): a new verse each visit
- `?mode=daily`: a consistent “verse of the day” (changes at 00:00 UTC)
- `?v=slug`: force a specific verse (e.g., `?v=john3_16`)
- `?theme=patriotic|mountain|paper`: pick the background theme

All verses are **KJV** (public domain). No external requests, works great on **GitHub Pages**.

---

## Quick Start (GitHub Pages)

1. Create a new repository on GitHub named **daily-bread** (or any name).
2. Upload these files to the repo root (index.html, styles.css, app.js, verses.js).
3. In GitHub: **Settings → Pages → Build and deployment → Source**: set to **Deploy from a branch** and choose **main / (root)**.
4. After it deploys, your site will be at:
   - `https://<your-username>.github.io/daily-bread/` (or the repo name if different).

## NFC Setup

- Program your NFC tag with a URL like:
  - Random: `https://<your-username>.github.io/daily-bread/?mode=random&theme=patriotic`
  - Daily:  `https://<your-username>.github.io/daily-bread/?mode=daily&theme=paper`
- To lock a specific verse, share a link with `?v=slug` (e.g., `?v=john3_16`).

## Add/Change Verses

Open `verses.js` and append objects of the form:

```js
{ "slug": "john3_16", "ref": "John 3:16", "text": "For God so loved the world..." }
```

- **slug**: lowercase, underscores; unique id for the verse
- **ref**: pretty reference string
- **text**: KJV or another translation you have rights to

## Theming

Choose a theme with `?theme=patriotic`, `?theme=mountain`, or `?theme=paper`.

You can also customize the CSS gradients in `styles.css` for your brand (e.g., **Freedom Forge Prints** colors).

---

© Public domain verses (KJV). Use freely.

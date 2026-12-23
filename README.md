# Selv website

The landing page and privacy policy for Selv, the evening reflection app. Plain HTML and CSS, plus a small script (`scroll.js`) for the scroll effects. No build step, no web fonts and no trackers. The default palette is lavender mist (`#faf8ff` background, violet accents).

For local theme comparisons, open `theme-preview.html` with `python3 -m http.server`.

| File | What |
|---|---|
| `index.html` | Landing page |
| `privacy.html` | Privacy policy (use its URL for the App Store and Google Play listings) |
| `styles.css` | Shared styles |
| `scroll.js` | The sunset behind the hero and the phone that follows the steps; does nothing when the visitor prefers reduced motion |
| `screens/` | App screens in the Dusk theme with sample notes (660 px wide WebP, from the 6.9" iPhone simulator; `mac.webp` is the Mac window, 1800 px wide with a transparent edge) |
| `icon.svg`, `apple-touch-icon.png` | Placeholder logo, copied from the app repo's `assets/brand` |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

All links are relative, so the site works as an organization site (`<org>.github.io`) or as a project site (`<org>.github.io/<repo>/`).

## Preview

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

## Publish on GitHub Pages

1. Push this folder to a repository in your organization. Name it `<org>.github.io` to serve it at the root.
2. In the repository, open Settings → Pages, choose "Deploy from a branch", then `main` and `/ (root)`.
3. For a custom domain, add a `CNAME` file containing the domain and set up DNS as GitHub describes.

## Before publishing

- When the apps are live, replace "Coming soon to iPhone, iPad, Mac and Android" in `index.html` with links to the App Store and Google Play.
- If you run a public sync server, name it in the "Optional sync" section of `privacy.html`.

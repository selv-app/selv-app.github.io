# Selv website

The landing page and privacy policy for Selv, the evening reflection app. Plain HTML and CSS, plus a small script (`demo.js`) that types out the example notes. No build step, no web fonts and no trackers. The default palette is lavender mist (`#faf8ff` background, violet accents).

For local theme comparisons, open `theme-preview.html` with `python3 -m http.server`.

| File | What |
|---|---|
| `index.html` | Landing page |
| `privacy.html` | Privacy policy (use its URL for the App Store and Google Play listings) |
| `styles.css` | Shared styles |
| `demo.js` | Types the example notes under the steps; skipped when the visitor prefers reduced motion |
| `app-screenshot.png` | The app's "Your day" screen, shown in the hero (720 px wide, from the 6.9" App Store screenshot) |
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

- When the apps are live, replace "Coming soon to iPhone, iPad and Android" in `index.html` with links to the App Store and Google Play.
- If you run a public sync server, name it in the "Optional sync" section of `privacy.html`.

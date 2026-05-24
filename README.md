# ST Grade Calculator

Static semester grade calculator for ST (Sciences and Technology) programs.

## Deploy

This site is a single static app. Upload the entire folder to any static host.

### GitHub Pages

1. Create a repository and push this folder.
2. Go to **Settings → Pages**.
3. Set source to **Deploy from branch** → `main` → `/ (root)`.
4. Your site will be at `https://<username>.github.io/<repo>/`.

The included `.nojekyll` file ensures GitHub Pages serves the site correctly.

### Netlify

1. Drag the `st-grade-calculator` folder onto [app.netlify.com/drop](https://app.netlify.com/drop), or connect your Git repo.
2. Build command: leave empty.
3. Publish directory: `.` (root).

### Vercel

```bash
npx vercel --prod
```

Run inside this folder. No build step required.

### Any web server

Copy all files to your server document root. The app loads from `html/index.html` (root `index.html` redirects there).

## Project structure

```
st-grade-calculator/
├── index.html          # Redirects to html/index.html
├── html/
│   └── index.html      # Page structure and markup
├── css/
│   └── styles.css      # Layout and visual styles
├── js/
│   └── app.js          # Calculator logic and module data
├── favicon.svg
├── 404.html
└── ...
```

## Files

| File | Purpose |
|------|---------|
| `html/index.html` | Page structure and markup |
| `css/styles.css` | Layout and visual styles |
| `js/app.js` | Calculator logic and module data |
| `favicon.svg` | Site icon |
| `404.html` | Redirects unknown paths to home |
| `_redirects` | Netlify: serves the app at `/` from `html/index.html` |
| `robots.txt` | Search engine access |
| `netlify.toml` | Optional Netlify headers |
| `vercel.json` | Vercel config and `/` rewrite |

## Notes

- Grades are saved in the browser (`localStorage`) — nothing is sent to a server.
- Works offline after the first load (except Google Fonts; system fonts are used as fallback).

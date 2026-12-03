# SnapCart website

The website for **Snap Cart: AI Expense Scanner**, built the same way as the Qwitz site (`qwitz-website`): plain HTML, CSS and JS, no build step. Open `index.html` in a browser, or upload the folder as-is to any static host (GitHub Pages or Cloudflare Pages).

- `index.html`: the landing page (hero, how it works, features).
- `terms.html`, `privacy.html`: the Terms & Conditions and Privacy Policy, text unchanged from the old `terms.md` / `privacy.md`. They stay at the same addresses: `/terms`, `/terms.html`, `/privacy` and `/privacy.html` all keep working, so the links in the App Store and in the app don't break.
- `support.html`: support e-mail and answers to the usual questions.
- `styles.css`: all styling. Colors come from the app icon (warm near-black `#221E1F`, white cart, gray scan corners).
- `main.js` + `vendor/liquid-glass.js`: store-button links, the liquid glass header and the phone menu.
- `assets/snapcart-mark.svg`: the app logo as a vector (header). `assets/snapcart-icon.svg`: the same mark on the icon tile (favicon). `apple-touch-icon.png` and `snapcart-icon-512.png` are made from the app's `app-logo-1024.png`.
- `fonts/`: Geist Serif and Poppins SemiBold, SIL Open Font License (`OFL-*.txt`).
- `CNAME`, `app-ads.txt`: unchanged (GitHub Pages domain and AdMob).
- `.nojekyll`: the site is plain HTML now, so GitHub Pages skips Jekyll.

Still to fill in:
- The App Store and Google Play links: `STORE_URLS` at the top of `main.js`. Until a URL is there, the button shows but links nowhere.
- The phones show the app's screens drawn in HTML (the `.device` / `.screen` blocks in `index.html`). To use real App Store screenshots instead, replace a `.device` with an `<img>` like the Qwitz site does.

When you change `styles.css` or `main.js`, bump the `?v=` number in the `<link>`/`<script>` tags of every page so browsers fetch the new file.

Third-party code: @avenra/liquid-glass 1.2.0, MIT licence (`vendor/LICENSE`).

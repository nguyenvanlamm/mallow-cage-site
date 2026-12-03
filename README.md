# mallow-cage-site

Landing page, Privacy Policy and Support page for the iOS game **Mallow Cage**.

- Site: https://nguyenvanlamm.github.io/mallow-cage-site/
- Privacy URL (App Store): https://nguyenvanlamm.github.io/mallow-cage-site/privacy.html
- Support URL (App Store): https://nguyenvanlamm.github.io/mallow-cage-site/support.html

Static HTML with no build step. GitHub Pages publishes the `main` branch from the root folder, so every push to
`main` updates the site. No GitHub Actions.

- `assets/play.jpg` and `assets/home.jpg` are 2x captures of the real game screens; the icons come from the game's
  `assets/icon/icon-1024.png`. `assets/og.jpg` (1200x630, link previews) sets the headline in the site fonts beside a
  real frame of Camp Forty-Seven (`build/scene_check/store_m8_tilt_18.png` in the game repo).
- `assets/clip-golden.mp4` / `.webm` is a muted 4 s loop of real frames (`store_m8_tilt_00`-`18`: one tilt ending in
  "Golden!"); `assets/clip-golden.jpg` is its still poster. `assets/site.js` plays it only while on screen, never with
  prefers-reduced-motion, and gives it a pause button. The same first-party script runs the "Send Mallow Cage to a
  friend" share action (Web Share API, copy-link fallback, mailto: without JS). No network requests, nothing stored.
- At launch, replace every "coming soon": the hero status line and closing heading in `index.html`, the JSON-LD
  `description` and `creativeWorkStatus`, the share text in `assets/site.js` and its mailto: body in `index.html`,
  `llms.txt`, and `assets/og.jpg`.
- Colours come from the game's `lib/theme/tokens.dart`. The fonts in `assets/fonts/` are Young Serif and Atkinson
  Hyperlegible, both under the SIL Open Font License 1.1 (texts beside them), subset to Latin and stored as WOFF
  (`pyftsubset --unicodes=U+0020-007E,U+00A0-00FF,U+2013-2026,U+2190-2193,... --flavor=woff`). If new copy needs a
  character outside that set, re-subset from the game's TTF files.
- The privacy page must match what the app really stores (`lib/game/progress.dart`, `toJson`): change the app,
  change this page.
- `sitemap.xml` and `llms.txt` sit at the site root for search engines and AI assistants; the host-root
  `robots.txt` and `llms.txt` (in the `nguyenvanlamm.github.io` repo) point to them. A `robots.txt` in this repo would
  not be read. When the copy changes, update `llms.txt` and the JSON-LD in each page's `<head>` to match, and the
  `<lastmod>` dates in `sitemap.xml`.

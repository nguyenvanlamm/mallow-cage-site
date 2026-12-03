# mallow-cage-site

Landing page, Privacy Policy and Support page for the iOS game **Mallow Cage**.

- Site: https://nguyenvanlamm.github.io/mallow-cage-site/
- Privacy URL (App Store): https://nguyenvanlamm.github.io/mallow-cage-site/privacy.html
- Support URL (App Store): https://nguyenvanlamm.github.io/mallow-cage-site/support.html

Static HTML with no build step. GitHub Pages publishes the `main` branch from the root folder, so every push to
`main` updates the site. No GitHub Actions.

- `assets/play.jpg` and `assets/home.jpg` are 2x captures of the real game screens; the icons come from the game's
  `assets/icon/icon-1024.png`; `assets/og.jpg` combines the two for link previews.
- Colours come from the game's `lib/theme/tokens.dart`. The fonts in `assets/fonts/` are Young Serif and Atkinson
  Hyperlegible, both under the SIL Open Font License 1.1 (texts beside them).
- The privacy page must match what the app really stores (`lib/game/progress.dart`, `toJson`): change the app,
  change this page.
- `sitemap.xml` and `llms.txt` sit at the site root for search engines and AI assistants; the host-root
  `robots.txt` and `llms.txt` (in the `nguyenvanlamm.github.io` repo) point to them. A `robots.txt` in this repo would
  not be read. When the copy changes, update `llms.txt` and the JSON-LD in each page's `<head>` to match, and the
  `<lastmod>` dates in `sitemap.xml`.

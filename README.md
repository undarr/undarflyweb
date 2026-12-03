# Undarfly Universe (React + Vite + Tailwind)

Converted from the Oxygen Builder export of fly.undarr.com. All pages are done:
Home, Profile, Story, Projects, Algeble, Decryptinator and UCM (original URL slugs kept).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Structure
```
src/
  components/  Header, NavMenu, Footer, Layout, Hero, QuoteBanner, LearnMore, SocialIcons,
               Timeline, Pill, GradientButton, ScrollToTop, ui/ (TextLink, LinkRow, PageIcon)
  pages/       Home, Profile, Story, Projects, Algeble, Decryptinator, Ucm, NotFound
  data/        nav.js, site.js, profile.js, story.jsx, ucm.jsx, decryptinatorGuide.jsx
  lib/         scroll.js, ui.js (shared class strings)
  index.css    Tailwind v4 @theme: colors, fonts, breakpoints
public/images/ every image from wp-content/uploads (flat, original file names)
```

## Design tokens (from `universal.css`, `51.css`, `61.css`)
| Token | Value |
|---|---|
| Brand lime (header, footer, hero title) | `#b6ff00` |
| Quote banner | `#87a96b` |
| Label / card overlay | `#566d8f` (overlay at 80%) |
| Caption / body text | `#3b3c38` / `#404040` |
| Footer divider / social hover | `#d7193d` / `#e64034` |
| Social circles | `#ff4c1c` |
| Nav hover / Undarflow button | `#0000ff`, hover `#007f7f` |
| Dropdown item hover | `#ffff00` |
| Fonts | Maven Pro (body), Oswald (headings), Allura (#DreamBig), Roboto (Profile pills) — Google Fonts |
| Headings (h1) | 52 / 68 / 88 / 100px at the four breakpoints (h2 44/51/52, h3 36/44) |
| Container | 1120px max, 20px side padding |
| Breakpoints | sm 480 · md 768 · lg 992 · nav 1121 (Oxygen max-widths 479 / 767 / 991 / 1120, +1px) |

## Notes
- Deep links (e.g. `/profile`) need an SPA fallback on your host (serve `index.html` for unknown paths).
- `src/data/site.js` → `quote.lines` holds placeholders; paste the two lines from the original page.
- Long page copy lives in `src/data/` (generated from the export, then hand-editable). Links in it use `<TextLink>`.
- Intentional differences from the original: Story timeline is a single-column layout below 992px (the Oxygen one overlaps),
  iframes and the Profile photo no longer overflow/stretch on phones, and Home cards link to their pages.

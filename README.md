# Undarfly Universe (React + Vite + Tailwind)

Converted from the Oxygen Builder export of fly.undarr.com. Header, Footer and Home are done;
the other pages are `ComingSoon` stubs wired to the original URL slugs.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Structure
```
src/
  components/  Header, NavMenu, Footer, Layout, Hero, QuoteBanner, LearnMore, SocialIcons, ScrollToTop
  pages/       Home, ComingSoon, NotFound
  data/        nav.js (menu), site.js (copy, links, card content)
  lib/         scroll.js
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
| Fonts | Maven Pro (body), Oswald (headings), Allura (#DreamBig) — Google Fonts |
| Container | 1120px max, 20px side padding |
| Breakpoints | sm 480 · md 768 · lg 992 · nav 1121 (Oxygen max-widths 479 / 767 / 991 / 1120, +1px) |

## Notes
- Deep links (e.g. `/profile`) need an SPA fallback on your host (serve `index.html` for unknown paths).
- `src/data/site.js` → `quote.lines` holds placeholders; paste the two lines from the original page.

# Site Integrity & Reading UX Audit Report — `zp77book.github.io`

- **Audit Branch**: `chore/site-integrity-audit` (branched from `main` @ `8848c0651a528510c8fdb1cfddec145726be1b06`)
- **Audit Scope**: `E:\DevWork\zp77book.github.io` (pre-built static GitHub Pages deployment artifact)
- **Redlines Enforced**: Zero edits to novel prose/chapters/EPUB, zero edits to `CNAME`/GitHub Pages secrets, zero new frontend dependencies, zero direct deployment/push.

---

## 1. Repository Architecture & Build Status

- **Stack**: Pre-built static single-page application generated upstream by Vite + React `19.3.1` + Rust/WASM (`assets/zero_ring_core_bg-BqtWfMQ7.wasm`, `113,689 B`) + self-hosted WOFF2/WOFF fonts (`@fontsource/barlow-condensed`, `@fontsource/ibm-plex-mono`) + Natural Earth (`world-atlas 2.0.2`) + WebP/AVIF visual archive + EPUB 3 download (`downloads/《零点（ZERO-POINT）》（精修完整版）.epub`).
- **Build Command**: **None in this repository** (`package.json`, `vite.config.*`, and `src/` reside upstream; this repo contains only the compiled static output deployed to GitHub Pages). Because `assets/*-<hash>.*` filenames are content-hashed Vite bundles, no minified JS or hashed CSS files were mutated; static fixes were applied strictly to `index.html` and `manifest.webmanifest`.
- **Inventory & Git Hygiene**: `302` baseline tracked files (`22,650,276 B` / `21.60 MiB`), **0** exact duplicate files (by SHA-256), **0** source maps (`.map`), **0** temp/backup artifacts, `.nojekyll` present, `robots.txt` + `sitemap.xml` valid and aligned on `https://zp77book.github.io/`.

---

## 2. Automated Integrity, Route, Network & License Verification

All checks were verified both statically across all 302 tracked files + 142 EPUB internal entries and dynamically via a local `127.0.0.1` HTTP static server crawled with headless Chrome CDP across **44 route views** (all 11 SPA routes `#home`, `#route`, `#replay`, `#lab`, `#cup`, `#codriver`, `#vitrine`, `#crew`, `#almanac`, `#guide`, `#book` × `?lang=zh`/`?lang=en` × `1440×900` & `390×844`) plus **16 deep-link views** (`#guide?q=零环`, `#guide?q=Zero-Ring`, `#guide?term=卡尔曼`, `#replay?t=1748&blind=1`, `#home?modal=vol1`) and interactive flows (Sample Reader themes/TOC/footnotes, `#home` volume modal prev/next, `#almanac` issue prev/next/sky themes, `#lab -> #guide` return bar, `#book` SHA-256 fold & Cover Motifs modal).

| Check | Result | Evidence |
| :--- | :---: | :--- |
| **Internal HTTP & Static Asset Links** | **PASS (0 broken)** | `389/389` runtime HTTP requests returned `200 OK`; `72/72` unique DOM links valid; `299/302` files referenced (`3` unreferenced: `.nojekyll`, `robots.txt`, and unlinked `NOTICES.txt`); `0` missing local references. |
| **External Runtime Requests (Default Browse)** | **PASS (0 requests)** | `0` external network requests fired during default browsing across all 11 routes and deep links. On-demand Pyodide CDN (`cdn.jsdelivr.net/pyodide/v0.27.5/...`) spawns only on explicit click in `#lab`; Cloudflare Beacon slot (`cloudflareAnalyticsToken`) is `""` (inactive). |
| **Console / Page Errors** | **PASS (0 errors)** | `0` console errors, `0` console warnings, `0` uncaught exceptions across all 60 crawled views. |
| **License Consistency (`All Rights Reserved`)** | **PASS (0 CC hits)** | **0** hits for `CC BY`, `CC-BY`, `Creative Commons`, `CC0`, `BY-NC`, `BY-ND`, or `知识共享` across all 302 repo files and all 142 internal EPUB entries. `All Rights Reserved` / `保留所有权利` verified in `index.html` JSON-LD, `config.js`, `#book` (ZH & EN), and EPUB `content.opf` + `colophon.xhtml`. Third-party OSS/OFL notices in `NOTICES.txt` remain intact. |
| **Public EPUB 3 Integrity & Checksum** | **PASS** | `1,010,513 B` (`986.83 KB`), SHA-256 `bddd596a3a63bf32ce887219f30706a70debf6880970844c233ee192519cdb70` (exact match with `config.js` and `#book` UI); `mimetype` stored first (`0` extra); `0` XML errors across 139 XML/XHTML files; `1,084` internal links/fragments verified with `0` broken; internal master SHA-256 `e8271f35f7b655e6b3dee5aabe93c0eecb25a42a2f5924b6138afc594afdfb4d` intact. |
| **Mobile & Desktop Overflow / Images / Titles** | **PASS** | `0` horizontal overflows (`scrollWidth <= innerWidth`) across `1440×900` and `390×844`; `0` missing `alt` attributes; `<html lang>` and `<title>` update accurately across all routes in ZH & EN. |

---

## 3. Minimal Verified Fixes Applied on `chore/site-integrity-audit`

Only two non-prose static files were modified (`0` novel prose files or minified JS/EPUB files touched):

1. **`index.html`**
   - **`<noscript>` visibility bug (P1)**: Added `<noscript><style>#root{display:none}</style></noscript>` so non-JS visitors see the fallback EPUB download card immediately instead of being pushed below a `100svh` `#root` spinner.
   - **PWA meta completeness (P3)**: Added `<meta name="mobile-web-app-capable" content="yes">` alongside `apple-mobile-web-app-capable`.
   - **Scoped CSS accessibility & reading-UX overrides (`<style id="a11y-audit-overrides">`)**:
     - **P0 Sample Reader invisible secondary CTA (`1.02:1 – 1.30:1` → `>= 10:1`)**: Bound `--text: var(--sd-text); --line: var(--sd-line)` on `.sampleDrawer` so the secondary `.action` link ("前往以文会友页" / "Visit The Book") no longer inherits dark-mode white text on light/sepia paper or dark-mode text on night mode.
     - **P1 `#almanac` Snow theme unreadable breadcrumb & footer (`2.65:1` → `7.69:1` / `8.69:1`)**: Set `--muted: #bfae98` (`7.69:1` on `#241d18`) and `--accent: #e5b368` (`8.69:1`) inside `.museum.almanac-page:has(.al-root[data-sky=snow])`.
     - **P1 Light/paper `:focus-visible` ring contrast (`1.75:1 – 1.90:1` → `>= 5.23:1`, WCAG 2.1 SC 1.4.11)**: Used `:where(...)` scoping so dark amber `#9a4a0c` focus rings apply on `.paper:not(.almanac-page)` (`5.55:1` on `#f6f1e7`), light `#almanac`, and light/sepia `.sampleDrawer` (`5.23:1` floor on `#f3ead8`), while preserving bright `#ffa367` rings on dark `header.mast`, `#almanac` Snow mode, `.sampleDrawer[data-theme=night]`, and `.zl-py-code`.
     - **P1 `#almanac` Autumn/Summer gold accent contrast (`2.60:1 – 3.36:1` → `>= 4.69:1`)**: Darkened light-mode `--al-gold` and `--accent` to `#8f5b12` (`4.69:1` on `#f1e8d5` cards, `5.08:1` on `#f7f1e3`, `5.30:1` on `#fbf6ea`).
     - **P2 `#guide` desktop reading measure (`1010px` / ~121 EN ch/line → `68ch` / `587px`)**: Constrained `.definition > p { max-width: 68ch; }` for comfortable desktop reading while preserving mobile layout.
     - **P2 Secondary AA contrast polish**: Darkened `.paper` `--accent` to `#8f5b12`, `.sampleDrawer` light/sepia `.sd-term` & `.sd-pop strong` to `#8f3c0a`, sepia `.sd-cta > p` to `#4f4639`, and raised `.tc-pill` opacity from `0.54` to `0.9` (`5.04:1` on `#0b0e12`, leaving `.langpick` untouched).
2. **`manifest.webmanifest`**
   - Split `"purpose": "any maskable"` on `/icon-192.png` and `/icon-512.png` into separate `"any"` and `"maskable"` icon entries per Web App Manifest / Lighthouse best practice.

---

## 4. Non-Code Findings, Oversized Assets & Upstream Recommendations

The following items should be addressed in the upstream source repository (`web-museum`) during the next scheduled rebuild rather than hand-patching compiled JS bundles here:

### A. Oversized Static Assets & Payload Cleanup
- **`jeddah.webp` (`357,824 B` / `349.4 KiB`, `1902×827`)**: Eagerly preloaded on every page load (`<link rel="preload" as="image" href="/jeddah.webp">`). Re-encoding at slightly lower WebP quality (or serving an AVIF variant) to `~120–160 KB` would save `~200 KB` on first paint / LCP.
- **`vol04.webp` (`149,026 B`, `1024×683`)**: Higher resolution than `vol01/02/03/05/06.webp` (`504×504`, `77–108 KB`); downscaling to match saves `~60–80 KB`.
- **`almanac-comic/lg/*.webp` (`36` files `>= 150 KiB`, `155–210 KB`)**: Largest are `02-zhangye-wide.webp` (`209,974 B`), `07-finland-candles.webp` (`208,584 B`), `09-jeddah-wide.webp` (`207,060 B`), `08-paloalto-cup.webp` (`202,930 B`). Modern browsers already receive the lazy-loaded `.avif` counterparts (`19.1%` smaller across all 188 `almanac-comic/` files: `7.36 MB` vs `9.10 MB`; `19.9%` smaller in `lg/` alone: `5.53 MB` vs `6.90 MB`), so this mainly impacts WebP-only fallbacks.
- **Legacy `.woff` fonts (`3` files, `52,780 B` / `51.5 KiB`)**: `barlow-condensed-*.woff` and `ibm-plex-mono-*.woff` sit alongside `.woff2` files. Since ESM + WebAssembly already require modern browsers with universal WOFF2 support, the `.woff` fallbacks can be dropped from `@fontsource` imports upstream.
- **EPUB `OEBPS/images/cover.jpg` (`403 KB` raw / `283 KB` compressed)**: Accounts for ~28% of the `986.83 KB` EPUB download; optional recompression can be evaluated in a future EPUB release (untouched here to preserve published checksum `bddd596a...`).

### B. Upstream Accessibility, Compliance & Polish Backlog
1. **Link `/NOTICES.txt` in the UI (`P2`)**: `NOTICES.txt` (`17,236 B`) exists at the site root with intact MIT / ISC / SIL OFL 1.1 / Natural Earth notices, but has `0` links from `index.html`, footer, or `#book`. Add a footer or `#book` link to `/NOTICES.txt` upstream.
2. **Fold `#a11y-audit-overrides` into upstream CSS (`P2`)**: Move the CSS rules currently in `index.html`'s `<style id="a11y-audit-overrides">` into upstream `src/` stylesheets so future Vite rebuilds preserve them cleanly, and evaluate contrast on primary orange `#ff5a1f` CTA buttons (`.action.hot`, `.cd-action-btn.cd-start`, `.vt-btn.hot`, active `#route` pin `#e88a46` — currently `2.23:1 – 3.12:1` with white text; dark ink `#0e1217` or darker `#c93e0c` fill clears AA `4.5:1`).
3. **Heading & dialog semantics (`P2`)**:
   - In `#lab` (`Lab.tsx`), promote `<h3>` (`1000 Hz 仿真工况参数` / `1000 Hz SIL Controls`) to `<h2>` to eliminate the `h1 -> h3` skipped heading level.
   - In `dialog.volumeModal` (`#home?modal=vol1..6`), add `aria-label` or `aria-labelledby` (matching `sampleDrawer` and `motifModal`).
   - Add a visually-hidden skip-to-main link (`<a href="#main">`) targeting `<main id="main">`.
4. **Minor URL hygiene (`P3`)**:
   - In `Reading.tsx`, verify whether `http://www.autosports.org.cn/` (currently plain HTTP external `<a target="_blank" rel="noopener noreferrer">`) supports HTTPS.
   - Apply the same `https?://` protocol guard to `config.js` `discussionsUrl` in the footer (`index`) that is already used in `Reading.tsx`.
   - Normalize mixed `./` vs `/` asset prefixes (`Cup.tsx`, `Reading.tsx`, `index.html`) if the site is ever hosted under a subpath instead of root `/`.

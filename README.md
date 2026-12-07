# GMP Technical Solutions – static website redesign

Plain HTML/CSS/JS, no build step, no backend. Open `index.html` directly, or serve the folder:

    npx serve .        # or: python3 -m http.server 8000

Hash routes (`#/products`, `#/india-network` …) work on any static host.

## Structure
- `js/data/` – all content: `site.js` (company, offices, leadership, image registry), `catalog.js` (products, services, industries, projects, news, events), `india-map.js` (generated state geometry)
- `js/core/` – shell/nav, router + page transitions, Bionic Reading, theme, generated ambient music, reveals
- `js/pages/` – one file per page · `css/` – design system, sections, pages

## Content notes for the client review
- Official name on gmptech.net is **GMP Technical Solutions Pvt. Ltd.** (est. 2005, Mumbai; Shinryo majority-owned since Oct 2024).
- **Images**: GMP's own photographs are loaded from gmptech.net (with a designed fallback if a file fails). Run `node scripts/download-images.mjs` to copy them locally. Replace cleanroom photos by editing `GMP.imgPaths` in `site.js`. Project captions were inferred from file/category names – please confirm.
- **Directors**: gmptech.net publishes no names, photos or LinkedIn URLs, so four clearly-labelled profile slots are shown. Fill `GMP.leadership` in `site.js`; LinkedIn buttons activate when a URL is set.
- **News/Events**: only the Shinryo and TATA items come from the official site; the rest are marked "Sample copy". Events are "Demo listing" placeholders – replace with confirmed dates.
- **India map**: schematic, illustrative boundaries. Distances are straight-line estimates, not logistics routes.
- Official site is inconsistent on some figures (2,000 vs 1,300 projects; 53 vs 60+ countries); the site uses the 2,000+ projects figure and avoids a country count.
- **Music**: original ambient audio generated live with Web Audio (no licensing); starts only after a click.
- Contact form is a demo; it sends nothing and offers a pre-filled `mailto:`.

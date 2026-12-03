# Gaddam Narsimha — Official Website (frontend preview)

React + Vite. Telugu at `/`, English at `/en/`. No backend yet: forms validate but send nothing.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Where to change things
| What | File |
|---|---|
| Biography, organisations, journey, quotes, brand lines | `src/data/profile.js` |
| Election ledger | `src/data/elections.js` |
| News, media, gallery, events, initiatives (all **sample**) | `src/data/samples.js` |
| Menu and interface wording | `src/i18n/ui.js` |
| Colours, fonts and spacing | `src/styles/tokens.css` |
| Motion | `src/styles/motion.css`, `src/components/Motion.jsx` |
| Illustrations | `src/components/Art.jsx` |

## Replacing sample photos
Sample photos come from `photo('seed')` in `src/data/samples.js` and are shown with a
“Sample photo” tag. Put real files in `public/images/…` and replace the `photo(...)` call
with the path, e.g. `img: '/images/news/village-visit.jpg'`. Then remove the `sample` tag
from that item (`<Photo sample={false} />`).

## Before launch
- Remove `PaletteSwitcher` from `src/components/Shell.jsx` and the palette script from `index.html`. Hard-code the chosen palette.
- Set the real domain in `src/i18n/lang.jsx` (`SITE`).
- Add social links in the footer (`Shell.jsx`).
- Move to Next.js (or pre-render) for server-side SEO, per the brief.

See `DESIGN-MAP.md` for the brand, colour, motion and content decisions.

## Deploying on Vercel
The repo is ready to import as-is: **Vercel → Add New → Project → import this GitHub repo → Deploy**.
`vercel.json` already sets the Vite build (`npm run build` → `dist/`) and rewrites every path to
`index.html`, so links such as `/en/about` or `/journey` work when opened directly or refreshed.
No environment variables are needed. Every push to `main` redeploys automatically.

After the first deploy:
- Add the custom domain in Vercel (Project → Settings → Domains) and put the same domain in `SITE` in `src/i18n/lang.jsx`.

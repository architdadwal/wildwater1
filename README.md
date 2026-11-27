# Wild Water Creek website

React + Vite site for Wild Water Creek Bhikiyasain and Pancheshwar.

## Run
    npm install
    npm run dev        # local preview
    npm run build      # production build in /dist

## Edit
- `src/data.js`: WhatsApp number (`WA`, country code, no +), properties, experiences, blog posts, gallery captions, property details.
- `src/assets/images/`: photos. Keep the file names, or update `src/images.js`.
- `src/styles.css`: colors are CSS variables at the top (`--brand`, `--bg`, ...).
- Routes use the URL hash: `#home`, `#properties`, `#property-bhikiyasain`, `#experiences`, `#gallery`, `#blog`, `#post-<id>`, `#contact`.

## Deploy
Upload the `dist` folder to Netlify, Vercel or any static host. Hash routing needs no server rules.

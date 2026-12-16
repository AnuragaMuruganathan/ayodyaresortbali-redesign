# Ayodya Resort Bali

Single-page Next.js site. `npm install`, then `npm run dev`, or `npm run build && npm start`. Both run on http://localhost:3344.

- `lib/content.ts` holds the copy, offers, opening hours and links.
- `components/Story.tsx` renders the five Ramayana reliefs in Three.js. `public/relief/*-n.jpg` packs surface normals in red and green, and height in blue.
- `components/Lagoon.tsx` animates the water in the hero photograph. The plain photo is the fallback.
- `lib/meru.ts` is the roof-shaped reveal. The same shape is repeated in the `meru` keyframes in `app/globals.css`.
- Social images use the Vercel production address. Set `NEXT_PUBLIC_SITE_URL` to override it for a custom domain.

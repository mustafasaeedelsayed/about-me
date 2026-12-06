# about-me

A one-page, static About Me site for Mustafa Saeed. Next.js (App Router) on Cloudflare Workers via `@opennextjs/cloudflare`. No database, no API routes, no env vars.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build and preview (Workers runtime)

```bash
npm run preview    # opennextjs-cloudflare build && preview, http://localhost:8787
```

Hosting is switched on separately in the Hosting app; this repo does not deploy itself.

## Notes

- Fonts (Instrument Serif, Inter) are self-hosted from npm via `@fontsource`.
- Screenshots live in `public/shots/` and were taken from the live sites.

---
name: verify-app
description: Launch, health-check and drive the About Me page (Next.js on OpenNext/Workers preview) to verify a change works in the real app. Use after any change to src/app or public/.
---

# verify-app

The app is one static page at `/`. Preview port: **8791** (pick another if busy).

## Launch (from clean state)
```bash
rm -rf .open-next .next
npm ci
npx opennextjs-cloudflare build
setsid npx opennextjs-cloudflare preview --port 8791 > /tmp/verify-preview.log 2>&1 &
echo $! > /tmp/verify-preview.pid
```
Ready means usable: poll until `curl -s -o /dev/null -w '%{http_code}' http://localhost:8791/` prints `200` (up to 60s) AND the body contains `<h1>Mustafa Saeed</h1>`. A listening port alone is not ready.

## Doctor (read-only)
- `node -v` is 20+; `node_modules/.bin/opennextjs-cloudflare` exists.
- `grep -E '"[\^~][0-9]' package.json` prints nothing (versions pinned).
- `grep -rn "next/font/google" src` prints nothing.
- `curl -s -o /dev/null -w '%{http_code}' http://localhost:8791/` is 200.
- `curl -sI http://localhost:8791/shots/movewell.webp` is 200 (repeat for covertina, duck-tower, penta-b).

## Drive
Selectors on `/`: `header h1` (name), `main section` x5 (4 projects + `.contact`), each project `h2`, `figure img`, and `a[target=_blank][rel~=noopener]`; contact `a[href^="mailto:"]`.
Checks: heading order is one `h1` then `h2`s only; every `img` has non-empty `alt`; `document.documentElement.scrollWidth <= innerWidth` at 375 and 1280; no console errors. Headless Chrome via CDP (width 375 mobile and 1280) works; if shared libraries are missing, unpack the Debian libnspr4/libnss3/libatk*/libXcomposite/libXdamage/libatspi debs into `~/.fredrin/sysroot/browser` and set `LD_LIBRARY_PATH` to its `usr/lib/x86_64-linux-gnu`.

## Evidence
Save full-page screenshots at 375 and 1280 plus the curl status line and link grep output. Quote real exit codes.

## Cleanup
Kill only what Launch started: `kill -- -$(cat /tmp/verify-preview.pid) 2>/dev/null || kill $(cat /tmp/verify-preview.pid)`, then `rm /tmp/verify-preview.*`. Never `pkill node`.

## Feature map
- `features/intro.md`, `features/projects.md`, `features/contact.md`

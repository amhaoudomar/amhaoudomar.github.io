# Omar Amhaoud — Frontend Developer & Digital Marketer

A one-page, scrapbook-style portfolio: grid paper, draggable desk-object stickers, typewriter text and big
two-tone titles. Built with **Next.js (App Router) + TypeScript + Tailwind CSS + GSAP + Lenis**, exported as a
fully static site.

## Requirements

- Node.js 20 or newer (`node -v`)

## Install & run

```bash
npm install
npm run dev          # http://localhost:3000
```

## Build (static export)

```bash
npm run build        # writes the static site to /out
npm start            # serves /out locally to check the build
```

## Deploy (GitHub Pages + omaramhaoud.com)

The workflow in `.github/workflows/deploy.yml` builds the site and publishes it on every push to `main`.

1. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Repo **Settings → Pages → Custom domain**: `omaramhaoud.com`, then tick **Enforce HTTPS** once it is available.
3. DNS at your domain registrar:
   - `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` for `www` → `<your-github-username>.github.io`

## Editing content

All text lives in **`content.ts`**: hero, about, side hustles, receipts (experience, education, certificates,
skills), hyper-fixations and contact. In titles, wrap words in `*asterisks*` to make them **bold italic**.

| What | Where |
| --- | --- |
| Your photo | Put a PNG/JPG in `public/media/` (a cut-out PNG on a transparent background looks best) and set `about.photo` |
| Stickers | Positions are in `app/page.tsx` (`<Sticker art="laptop" x={…} y={…} w={…} rot={…} />`) |
| Sticker drawings | `components/StickerArt.tsx`: add a new SVG and register it in `ARTS` |
| Open Graph image | `public/og.png` (1200×630) |

## Theming

- **Colours:** CSS variables at the top of `app/globals.css`: `--paper`, `--blue` (cobalt), `--black`, `--lime`, `--orange`.
- **Fonts:** `app/layout.tsx`: Inter Tight (titles: light + bold italic) and Courier Prime (typewriter text).

## Structure

```
app/page.tsx          the whole page (sections: hero, about, side hustles, receipts, hyper-fixations, contact)
components/
  Sticker.tsx         draggable sticker wrapper (drag, float, hover wiggle)
  StickerArt.tsx      the illustrated desk objects (SVG)
  Reveal.tsx          scroll animations + <Title> (masked word reveal)
  Header.tsx          name + nav; colour follows the section underneath
  Marquee.tsx         skills ticker
  PhotoCard.tsx       photo frame with placeholder
  Cursor.tsx          custom cursor ("DRAG" on stickers)
  SmoothScroll.tsx    Lenis smooth scroll synced with GSAP ScrollTrigger
content.ts            all copy
```

## Accessibility & motion

Animations (floating, pop-ins, marquee) stop when the visitor prefers reduced motion. The custom cursor is
disabled on touch devices. Stickers have text labels, and the page uses real headings, landmarks and a skip link.

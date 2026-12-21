# eikopixel-site

Public site for **eikopixel** — the Eikogram Pixel Model, the format-free raster
super-model: a pixel `Surface` (pixel buffer, width and height, stride, palette,
colour space, alpha) with the `ToSurface` and `FromSurface` projection traits
and the shared `LossReport`.

Built with [Astro](https://astro.build), Vue islands, and Tailwind CSS v4.
Served from `www.eikopixel.org` via GitHub Pages (see `public/CNAME`).

Sibling site: [eikogram](https://www.eikogram.org), the vector super-model
(the Eikogram Drawing Model).

## Develop

```sh
npm install
npm run dev
```

## Verify

```sh
npm run lint     # eslint
npm run check    # astro check (types)
npm test         # vitest — register sanity (links, roles, MECE), NewsML feed
npm run build    # production build into dist/ (Astro, Pagefind, NewsML-G2)
npm run check:conformance   # baseline site checks against dist/
```

## Structure

- `src/data/projects.ts` — the project register (single source of truth for
  the grid and the filter island). Every entry is a real repository; crates.io
  links exist only for published crates.
- `src/components/ModelFlow.astro` — the signature element: eikopixel at the
  centre, `eikopixel-png` and `eikopixel-dib` projecting through the traits,
  with the vector sibling eikogram beside it.
- `src/components/Quickstart.astro` — verified snippets; do not add one that
  does not follow from the published crate documentation.

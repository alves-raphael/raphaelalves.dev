## Project

Portfolio site for Raphael Alves (fullstack engineer). Content is sourced from
`CV.pdf` (LinkedIn export) at the repo root.

### i18n

- English is the default/fallback, served at `/`. Portuguese lives at `/pt/`.
- All copy lives in `src/i18n/content.ts` (`content.en` / `content.pt`), typed
  by `Lang`. Page components take a `lang` prop and read from this dict —
  don't hardcode copy inside components; add/edit strings in `content.ts` and
  keep `en`/`pt` in sync.
- `src/layouts/Layout.astro` has a blocking inline script that auto-redirects
  `/` to `/pt/` when the browser's language is Portuguese, unless the visitor
  already picked a language via the nav switcher (stored in
  `localStorage['lang-choice']`, which then wins on every future visit).
- `src/pages/index.astro` (en) and `src/pages/pt/index.astro` (pt) are thin
  wrappers that just pick `lang` and pass it down — the actual page structure
  lives in `src/components/*`.

### Content that changes over time

- `years_experience`/"8+ years" text is computed in `src/lib/experience.ts`
  from `CAREER_START` (Nov 2017) — never hardcode the number; only update
  `CAREER_START` if the actual start date changes.
- The experience "changelog" (`src/components/Experience.astro`) is driven by
  the `releases` array per language in `content.ts`, newest job first as
  `vN.0.0`.
- The downloadable CV at `public/cv-raphael-alves.pdf` is a copy of the root
  `CV.pdf`; update both if the résumé changes.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

# raphaelalves.dev

Personal portfolio for Raphael Alves — fullstack engineer. Built with
[Astro](https://astro.build), served in English at `/` and Portuguese at
`/pt/`.

## Project structure

```text
/
├── CV.pdf                     # source résumé (LinkedIn export)
├── public/
│   ├── cv-raphael-alves.pdf   # downloadable copy of CV.pdf
│   ├── favicon.svg
│   └── favicon.ico
├── src/
│   ├── components/            # page sections (Nav, Hero, About, Stack,
│   │                             Experience, Credentials, Contact, Footer)
│   ├── i18n/
│   │   └── content.ts         # all copy, keyed by en/pt — edit here, not
│   │                             inside components
│   ├── lib/
│   │   ├── experience.ts      # computes years of experience from CAREER_START
│   │   └── i18n.ts            # {placeholder} string interpolation helper
│   ├── layouts/
│   │   └── Layout.astro       # shared shell, meta tags, language redirect
│   ├── pages/
│   │   ├── index.astro        # English (default)
│   │   └── pt/index.astro     # Portuguese
│   └── styles/
│       └── global.css         # design tokens ("technical spec sheet" theme)
└── package.json
```

Content, i18n behavior, and update conventions are documented in more detail
in `CLAUDE.md` / `AGENTS.md`.

## Commands

All commands run from the root of the project:

| Command           | Action                                       |
| :----------------- | :------------------------------------------- |
| `npm install`       | Install dependencies                         |
| `npm run dev`       | Start local dev server at `localhost:4321`   |
| `npm run build`     | Build the production site to `./dist/`       |
| `npm run preview`   | Preview the build locally before deploying   |

## Updating content

- Copy: edit `src/i18n/content.ts` (`content.en` / `content.pt`), keeping both
  languages in sync.
- Résumé: replace `CV.pdf` at the repo root and `public/cv-raphael-alves.pdf`
  together.
- Experience changelog: add a new entry to the top of the `releases` array in
  `content.ts` (both languages), versioned as `vN.0.0`.

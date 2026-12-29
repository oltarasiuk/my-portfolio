# portfolio – tarasiuk.site

Personal website of [Oleksandr Tarasiuk](https://tarasiuk.site/): a short home page and one page per project, in English and German.

Static [Astro 6](https://astro.build) site in strict TypeScript. It ships no client-side JavaScript. nginx serves it from a Docker image.

## Structure

```text
src/
├── i18n/
│   ├── en.ts, de.ts     # All text, one file per language
│   └── types.ts         # Shape both files must have
├── lib/
│   ├── site.ts          # Links, tags and skills shared by both languages
│   └── images.ts        # Picture names used in the text files
├── assets/              # Screenshots and covers, resized at build time
├── components/          # Card, screenshot, tags, text sections
├── layouts/Base.astro   # Page shell, navigation, metadata, footer
├── pages/[...lang]/     # Each file builds /page/ and /de/page/
└── styles/global.css
public/                  # CV, favicon, social preview images, robots.txt
```

To change text, edit `src/i18n/en.ts` and `src/i18n/de.ts` together. `npm run check` fails if one of them misses a field.

## Commands

| Command | Action |
| :------ | :----- |
| `npm ci` | Install dependencies |
| `npm run dev` | Start the dev server at `localhost:4321` |
| `npm run check` | Check types |
| `npm run build` | Build the site to `dist/` |
| `npm run preview` | Serve the build locally |

## Docker

```bash
docker build -t portfolio .
docker run -p 8080:80 portfolio
```

## Deployment

A push to `main` runs `.github/workflows/deploy.yml`, which builds the image and publishes it to GitHub Container Registry as `:latest` and `:<sha>`.

## License

MIT

# Portfolio

Personal site of Augustin Briolon: [august1.dev](https://august1.dev). One static page built with
[Astro](https://astro.build) and Tailwind CSS 4. No client framework: the only JavaScript shipped
is a few inline lines for the theme toggle and the live clocks.

## Commands

| Command        | What it does                                  |
| -------------- | --------------------------------------------- |
| `yarn dev`     | Start the dev server on http://localhost:4321 |
| `yarn build`   | Build the static site into `dist/`            |
| `yarn preview` | Serve the built site locally                  |
| `yarn check`   | Type-check `.astro` and `.ts` files           |
| `yarn test`    | Run unit tests with the Node test runner      |
| `yarn format`  | Format everything with Prettier               |

## Editing content

- Apps being built: `src/data/apps.ts`
- Past work: `src/data/archive.ts`
- Preview images: drop a `.webp` named after the item's `slug` in `src/assets/apps/` or
  `src/assets/work/`. It is picked up and resized at build time, no path to declare.

## Deploy

Pushed to Vercel as a static Astro site (`vercel.json` pins the framework preset).

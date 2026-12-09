# 100 days CSS

[100dayscss.netlify.app](https://100dayscss.netlify.app), built with React, styled-components, Sass and [Vite](https://vite.dev). Requires Node 20.19 or 22.12 and newer.

- `npm start`: dev server at http://localhost:8000
- `npm run build`: type check and production build in `dist/`
- `npm run serve`: serve the production build locally
- `npm run stylelint`: lint and fix styles

To add a day, create `src/components/days/dayN.tsx`, add it to `src/components/days/index.ts` and add `dayNBackground` to `src/style/theme.ts`.

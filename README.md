# The Del Vista Vegas

Property presentation for 8415 Del Vista Ct, Las Vegas, with four alternate designs sharing the same verified listing facts, photography and narrated film.

## GitHub Pages

- Repository: https://github.com/GNVX/del-vista-vegas
- Website: https://gnvx.github.io/del-vista-vegas/
- Every push to `main` runs `.github/workflows/pages.yml`, tests the page routes, prerenders all four designs and publishes `dist/client`.
- `bun run build:github` uses the separate `vite.github.config.ts` target with `/del-vista-vegas/` as its public address prefix. The ordinary `bun run build` remains the Lovable hosting target.
- The GitHub build resolves media pointers through the existing public property site's media endpoint; keep that published site available for photos and film. No private tokens are required by the published property pages.
- This repository was uploaded through the GitHub API; that does not establish Lovable two-way Git sync. Future source updates must be uploaded here or Git sync configured separately in Lovable settings.

## Lovable development

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

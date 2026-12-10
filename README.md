## GitHub Release Viewer

[![screenshot](/public/og-image.png)](https://ghrelease.fityan.tech)

**GitHub Release page with better UX.** Read and discover release notes of any GitHub public repository with ease.

👉 **https://ghrelease.fityan.tech** 👈

## Tech stack

- Vinext (Vite-based Next.js-compatible framework)
- React 19
- Tailwind CSS 4
- Shadcn UI
- Tanstack Query
- Cloudflare Workers (A1 deployment target)

## Installation

### Prerequisite

- Node.js 22 or higher
- pnpm 11 or higher

### Steps

- Clone this project
- Install the packages: `pnpm install`
- Run the development server: `pnpm dev`
- Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Build and preview

```bash
pnpm lint
pnpm build
pnpm start
```

`pnpm start` runs `vite preview` for the built app.

## Deployment

This project targets **Cloudflare Workers** (vinext Cloudflare A1 setup).

- Deploy command (Workers Builds): `pnpm run deploy:vinext`
- Preview deploy command: `pnpm exec vinext-cloudflare previews deploy`

## License

This project is licensed under the [MIT License](LICENSE).

## Support This Project

**Give a ⭐️** if this project helped you! Also please consider supporting this project by [**becoming a sponsor**](https://github.com/sponsors/fityannugroho).

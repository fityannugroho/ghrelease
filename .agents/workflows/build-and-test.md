# Build, Lint, Test Workflow

This project uses pnpm, Vinext/Vite, and Biome. Follow these commands and order.

## Install

```bash
pnpm install --frozen-lockfile
```

- Always use pnpm (no npm/yarn).
- Do not edit `pnpm-lock.yaml` manually.

## Lint / Format

```bash
pnpm lint
```

- Runs Biome: `biome check .`.
- Fix issues with:

```bash
pnpm lint:fix
```

## Type Checking

- There is no separate typecheck script.
- For an explicit type check:

```bash
pnpm exec tsc --noEmit
```

## Build

```bash
pnpm build
```

- Builds the vinext app (Vite-based build).

## Dev Server

```bash
pnpm dev
```

## Preview / Smoke Test

```bash
pnpm start
```

- Runs `vite preview` for the built app (local preview).

## Single Test / Targeted Checks

There is no unit test runner in this repo.
Use targeted checks instead:

- Lint only a subset:

```bash
pnpm lint -- --files "path/to/file.tsx"
```

- Format only a subset:

```bash
pnpm lint:fix -- --files "path/to/file.tsx"
```

- Typecheck only:

```bash
pnpm exec tsc --noEmit
```

## CI Expectations (Cloudflare Workers target)

- `pnpm install --frozen-lockfile`
- `pnpm lint`
- `pnpm build`
- `pnpm start` (or `vite preview`) for smoke test

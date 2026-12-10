# Agent Instructions for ghrelease

## Tech Stack

- Stack: Vinext (Vite-based Next.js-compatible framework), React 19, TypeScript 7, Tailwind CSS 4, Shadcn UI
- Deployment target: Cloudflare Workers (A1, vinext Cloudflare)
- Tooling: pnpm, Biome (lint + format), Tanstack Query, Vite
- Module system: ESM (`"type": "module"` in package.json)
- Node: >= 22.0.0, pnpm: >= 11.0.0

## Project Structure

- Routes/layouts: `app/`
- Reusable components: `components/`
- Shadcn UI primitives: `components/ui/`
- Library/utilities: `lib/`
- Static assets: `public/`

## Guidelines

- FOLLOW any [RULES](.agents/rules/) and [WORKFLOWS](.agents/workflows/) provided in the repository
- ASK FOR CLARIFICATION if requirements are ambiguous before proceeding
- Use available tools to gather context as needed
- Write clean, well-documented code IN ENGLISH
- Validate changes with tests

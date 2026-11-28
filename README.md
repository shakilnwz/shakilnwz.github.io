# Shakil Nawaz

Personal portfolio built with Next.js 16 (App Router, `output: 'export'`), React 19, TypeScript strict, Tailwind CSS v4, Three.js, and GSAP, deployed to Cloudflare Pages with `functions/api/contact.js`.

## Prerequisites

- [Node.js](https://nodejs.org/) (`24` in CI; `22+` supported)
- [pnpm](https://pnpm.io/) (`12.15+`)

## Getting Started

Install dependencies:

```sh
pnpm install --frozen-lockfile
```

Start the development server:

```sh
pnpm dev
```

Regenerate the 3D GLTF logo (`public/models/sn-logo.glb`) from `src/assets/icons/logo.svg`:

```sh
pnpm build:logo
```

Build static export (`./out`):

```sh
pnpm build
```

Run quality gates and tests:

```sh
pnpm lint && pnpm format:check && pnpm typecheck && pnpm test && ./.ai/bin/check
```

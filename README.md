# gustavorodrigues19.github.io

Personal site and blog of Gustavo Rodrigues, built with Next.js.

```
pnpm install
pnpm dev
```

Before opening a pull request:

```
pnpm lint
pnpm typecheck
pnpm build
pnpm exec playwright install chromium   # only the first time
pnpm test
```

The tests serve `out/` with Python 3, which macOS and Linux usually have.

The specs, design tokens and working rules are in [CLAUDE.md](CLAUDE.md).

# Serendipity Design

The Serendipity design language. This package owns everything about how the product *looks and speaks*, independent of any screen or component:

- **`src/globals.css`** — the full theme: color tokens (`@theme`), the dusk ambient background, liquid-glass card treatment (`.liquid-card` / `.liquid-panel`), reveal animations, typography rules, and utility classes.
- **`src/types.ts`** — the shared product vocabulary as TypeScript types (`Experience`, `Host`, `User`, `Lane`, `Post`, …), used by both the UI library and the app.
- **`src/constants.ts`** — design-facing constants: lane labels and colors, interest tags.

## How it's consumed

Both [Serendipity-UI](https://github.com/Serendipity-HQ/Serendipity-UI) and [Serendipity-UX](https://github.com/Serendipity-HQ/Serendipity-UX) depend on this repo as a git dependency:

```json
"@serendipity-hq/design": "github:Serendipity-HQ/Serendipity-Design"
```

```ts
import type { Experience, Lane } from '@serendipity-hq/design'
import { LANE_LABELS } from '@serendipity-hq/design'
```

```css
/* app/globals.css in Serendipity-UX */
@import "@serendipity-hq/design/globals.css";
```

The package ships raw TypeScript; the app transpiles it via `transpilePackages` in `next.config.ts`.

## Making a change

Open a PR here for anything design-language-wide: a palette shift, new tokens, type/vocabulary changes. After it merges, pick it up in the app:

```bash
# in Serendipity-UX
npm update @serendipity-hq/design
git commit -am "Bump design package" && git push   # ← this triggers the Vercel deploy
```

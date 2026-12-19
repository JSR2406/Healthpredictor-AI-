# HealthPredictor AI · Design System

A frontend design-system and interaction prototype for a health analytics experience, derived from the [original Figma design](https://www.figma.com/design/KAcC6f3hXHGfqwQ5G88UoI/Design-System-for-HealthPredictor-AI). No validated prediction model is demonstrated by this frontend alone.

`TypeScript` · `React` · `Vite` · `Radix UI` · `Recharts`

## Engineering map

| Path | Responsibility |
| --- | --- |
| [`src/App.tsx`](src/App.tsx) | Application shell |
| [`src/components`](src/components) | Reusable interface components |
| [`src/styles`](src/styles) | Design styles |
| [`src/Attributions.md`](src/Attributions.md) | Design and asset acknowledgements |

## Local development

Install Node.js and npm, then from the repository root:

```bash
npm install
npm run dev
```

Open the local address printed by the development server. Verify the production bundle with `npm run build`.



## Contributing

Review the implementation before proposing changes. Keep changes scoped to the UI, state management, or build configuration, include a reproducible example or validation step, and submit a pull request against the default branch. Never commit credentials or real user data.

# Architecture

QA Insights Dashboard is a static-first product with a TypeScript core.

## Layers

- **Presentation**: `index.html` (Tailwind + Chart.js)
- **Logic**: `src/` (score, status, alerts, metrics)
- **Data**: `data/metrics.json` (sample or live feed)

Can be embedded or run standalone. No backend required for the demo.

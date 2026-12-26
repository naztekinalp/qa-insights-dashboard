# QA Insights Dashboard

<p align="center">
  <img src="https://img.shields.io/badge/type-product-blue" alt="Product">
  <img src="https://img.shields.io/badge/demo-available-brightgreen" alt="Demo">
  <img src="https://img.shields.io/badge/license-MIT-blue" alt="License">
  <img src="https://img.shields.io/badge/TypeScript-blue" alt="TypeScript">
</p>

<p align="center">
  <strong>One screen for everything that matters about quality.</strong>
</p>

---

A clean, product-grade dashboard that shows quality score, risk, coverage, and release readiness at a glance.

Built for QA Leads and Engineering Managers who need stakeholders to understand quality without reading long reports.

![Dashboard](screenshots/dashboard.svg)

## Why It Exists

Quality information is usually scattered across multiple tools and documents. Stakeholders either ignore it or spend time interpreting it.

QA Insights Dashboard puts the signal that matters in one place so decisions can be made faster.

## Key Capabilities

- Overall Quality Score (0–100)
- Critical bugs and open risks
- Coverage by module
- Release readiness status (GO / Conditional / No-Go)
- Recent failures and alerts
- TypeScript helpers for score calculation and status rules

## Live Demo

```bash
open index.html
```

No setup required. Or host it on GitHub Pages.

## Quick Start

```bash
# Visual demo
open index.html

# Use the TypeScript helpers
npm install
npx ts-node src/score.ts
```

## Project Structure

```
src/
  score.ts      # Quality score calculation
  status.ts     # GO / Conditional / No-Go
  metrics.ts    # Dashboard metrics
  charts.ts     # Chart data helpers
  alerts.ts     # Alert rules
data/
  metrics.json  # Sample data
index.html      # Visual demo
screenshots/    # Product visuals
```

## Roadmap

- Real data connectors (Playwright, CI, Jira)
- Authentication and multi-team support
- PDF export
- AI-generated insights
- Custom branding

## Who It's For

- QA Leads who need a single source of truth
- Teams that want stakeholders to understand quality without reading reports
- Anyone building a modern quality culture

## License

MIT

---

**Naz Tekinalp** — Making quality visible.

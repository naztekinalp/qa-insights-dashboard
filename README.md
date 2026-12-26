# QA Insights Dashboard

> One screen for everything that matters about quality.

![Dashboard](https://img.shields.io/badge/type-product-blue)
![Live Demo](https://img.shields.io/badge/demo-available-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![TypeScript](https://img.shields.io/badge/language-TypeScript-blue)

A clean, product-grade dashboard that shows quality score, risk, coverage, and release readiness at a glance.

Built for QA Leads and Engineering Managers who want stakeholders to understand quality without reading long reports.

---

## Screenshots

![Metrics Overview](screenshots/metrics-overview.svg)

![Dashboard](screenshots/dashboard.svg)

---

## Features

- Overall Quality Score (0–100)
- Critical bugs & open risks
- Coverage by module
- Release readiness status (GO / Conditional / No-Go)
- Recent failures
- TypeScript helpers for score, status, and alerts
- Designed to be embedded or used standalone

## Live Demo

Open `index.html` in any browser — no setup required.

Or host it on GitHub Pages in one click.

## Example View

| Metric         | Value      | Trend |
|----------------|------------|-------|
| Quality Score  | 87         | ↑     |
| Open Risks     | 4          | ↓     |
| Coverage       | 81%        | →     |
| Release Status | Conditional| -     |

Stakeholders see the signal immediately.

## Quick Start

```bash
# Demo
open index.html

# Or use the TypeScript helpers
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

## Tech

- TypeScript
- Tailwind CSS + Chart.js (demo)
- Static-first (easy to host anywhere)

## Roadmap

- [ ] Real data connectors (Playwright, CI, Jira)
- [ ] Authentication & multi-team support
- [ ] PDF export
- [ ] AI-generated insights
- [ ] Dark mode & custom branding

## Who it's for

- QA Leads who need a single source of truth
- Teams that want stakeholders to understand quality without reading reports
- Anyone building a modern quality culture

---

**Naz Tekinalp** — Making quality visible.

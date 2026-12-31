# Data Provenance Policy (`data/`)

This directory contains **both** production registries and test/simulation fixtures. Never cite synthetic fixtures as live Google Search Console, Google Analytics 4, or revenue metrics.

## Live / Production Data Files
- `central_product_registry.json`, `products_master.json`, `products_master.csv` — Canonical product catalog and PKR/USD pricing source.
- `scheduler_run_report.json` — Updated by GitHub Actions (`auto-blog-publisher.yml`).
- `indexing_status_ledger.json` — Indexing lifecycle ledger maintained by `indexing_notifier.py`.
- `api_integrations_status.json` — Last preflight integration audit snapshot (verify timestamp before trusting).
- `technical_diagnosis_latest.json` — Live output of `DiagnosisEngine` (cleared of leaked unit-test mock data on `2026-12-31`; tests now run with `persist=False`).

## Synthetic / Simulation Fixtures (NOT Real Production Metrics)
- `analytics_report_7d.json` — `SYNTHETIC_MODEL_SIMULATION_FIXTURE` (required by `tests/test_conversion_analytics.py`).
- `analytics_report_14d.json` — `SYNTHETIC_MODEL_SIMULATION_FIXTURE`.
- `analytics_report_28d.json` — `SYNTHETIC_MODEL_SIMULATION_FIXTURE`.
- `analytics_report_56d.json` — `SYNTHETIC_MODEL_SIMULATION_FIXTURE`.

For real production metrics, always read live authenticated GitHub Actions reports in `audit_reports/audit_*.md` or query the GSC / GA4 / Bing Webmaster APIs directly.

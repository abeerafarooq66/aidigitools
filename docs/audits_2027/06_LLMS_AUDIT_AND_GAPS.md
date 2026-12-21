# 06. LLMS (`llms.txt` / `llms-full.txt` / `agents.md` / Markdown) Audit & 2027 Gap Analysis — `aidigitools.tech`

**Audit Date:** December 21, 2026 (2027 Readiness Standard)  
**Scope:** Machine-readable LLM discovery files (`llms.txt`, `llms-full.txt`, `agents.md`, `pricing.md`, `.well-known/agent-card.json`) compared against Top 5 Competitors.

---

## 1. Current `llms.txt` & Agent File Inventory
- `llms.txt`: `11,151` bytes (valid Markdown index).
- `llms-full.txt`: `46,103` bytes (full catalog & service context).
- `agents.md`: `18,033` bytes (agent operational & ordering guide).
- `pricing.md`: **Missing (`false`)**.
- `.well-known/agent-card.json`: **Missing (`false`)**.

---

## 2. Competitor `llms.txt` Benchmark
| Domain | `llms.txt` Status | Size (Bytes) | Key Observations |
|---|---|---|---|
| **`aidigitools.tech`** | `200 OK` | `11,151` | Clean H1 + blockquote + tool/service links; lacks `pricing.md` & `.well-known/agent-card.json` |
| **`aitoolspak.tech`** | `200 OK` | `16,823` | Larger (`+5,672` bytes) because it lists expanded catalog/service/blog links |
| **`aitoolspak.com`** | `200 OK` | `3,659` | Compact index linking `/products`, `/compare`, `/ai-subscription-price-index-pakistan` |
| **`substore.pk`** | `200 OK` | `1,945` | Minimal storefront summary |
| **`subspk.com`** | `404` | — | No `llms.txt` |
| **`amazontoolsbuy.com`** | `404` | — | No `llms.txt` |

---

## 3. Concrete 2027 LLMS Implementation Plan
1. **Create `pricing.md` (and `static/pricing.md`):** A clean, token-efficient Markdown price index of all `49` tools, `19` services, and `6` bundle deals in PKR with delivery SLAs and JazzCash/Easypaisa checkout instructions.
2. **Create `.well-known/agent-card.json`:** 2027 A2A (Agent-to-Agent) discovery card describing `AIDigiTools`, capabilities (`catalog_lookup`, `pkr_pricing`, `whatsapp_order_routing`), endpoints (`llms.txt`, `pricing.md`, `sitemap.xml`), and contact (`hello@aidigitools.tech`, `+92 316 0699695`).
3. **Update `scripts/build_standard_llms_txt.js`:** Ensure `llms.txt` and `llms-full.txt` reference `pricing.md`, `.well-known/agent-card.json`, and all `compare/`, `best/`, `guides/`, and `blog/` pages, surpassing `aitoolspak.tech`'s `16,823`-byte coverage cleanly without bloat.
4. **Update `robots.txt`:** Explicitly allow `/pricing.md$` and `/.well-known/agent-card.json$` alongside `llms.txt` and `agents.md`, and add `Content-Signal: search=yes, ai-train=yes, ai-input=yes`.


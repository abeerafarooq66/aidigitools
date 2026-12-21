# 04. GEO (Generative Engine Optimization) Audit & 2027 Gap Analysis — `aidigitools.tech`

**Audit Date:** December 21, 2026 (2027 Readiness Standard)  
**Scope:** Generative citation share, brand entity consensus, `sameAs` graph, freshness signals, and AI crawler accessibility vs Top 5 Pakistani Competitors.

---

## 1. Current GEO Baseline
- **Ahrefs AI Discoverability Score:** `98` (`Bot access: 100`, `Machine readability: 93`, `Freshness: 100`).
- **GA4 AI Assistant Conversions:** `63` sessions -> `43` key events (`51.19%` of site-wide conversions).
- **Competitor AI Crawler Comparison:**
  - `aidigitools.tech`: `robots.txt` (`3,188` bytes) explicitly allows `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended`.
  - `aitoolspak.tech`: `OAI-SearchBot=true`, `llms.txt` (`16,823` bytes).
  - `aitoolspak.com`, `subspk.com`, `amazontoolsbuy.com`, `substore.pk`: `OAI-SearchBot=false` (no explicit `OAI-SearchBot` allow rule); `subspk.com` and `amazontoolsbuy.com` return `404` on `/llms.txt`.

---

## 2. GEO Gaps Identified (2027 Standard)
1. **Freshness Lag on `31` Pages:** `dateModified` and visible `Updated` badges on `index.html`, `deals.html`, `about.html`, `contact.html`, `blog/*`, `compare/*`, `best/*`, `guides/*`, `categories/*`, `tools/canva-pro.html`, and `tools/midjourney.html` do not reflect `2026-12`. Generative engines weight `dateModified` + visible update timestamps heavily for PKR pricing queries.
2. **Stale Model Names in `25` Pages:** Mentioning `GPT-4o` or `Claude 3.5 Sonnet` as current flagship models reduces generative trust and citation accuracy in late-2026/2027 answers.
3. **Missing `Content-Signal` Directive in `robots.txt`:** Cloudflare/IETF `Content-Signal: search=yes, ai-train=yes, ai-input=yes` is an emerging 2026–2027 standard for explicit AI search & RAG permissioning.
4. **Off-Site Entity Consensus (External Citations):** DR `0` and `6` dofollow links limit unprompted ChatGPT/Perplexity brand mentions compared to established domains.

---

## 3. Concrete 2027 GEO Implementation Plan
- Update `dateModified` to `2026-12-21` across all `31` lagging HTML pages.
- Refresh stale model strings across product, service, category, and homepage files.
- Add `Content-Signal: search=yes, ai-train=yes, ai-input=yes` to `robots.txt` and `static/robots.txt`.
- Continue off-site authority distribution (Product Hunt launch Dec 21, 2026, GitHub, Kaggle dataset, AlternativeTo, IndieHackers, Medium).


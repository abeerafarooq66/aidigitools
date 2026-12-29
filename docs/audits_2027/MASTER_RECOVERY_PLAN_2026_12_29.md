# AIDigiTools — 2027 Live Recovery & AI Growth Master Plan (Dec 29, 2026)

**Repository:** `abeerafarooq66/aidigitools`  
**Live Property:** `https://aidigitools.tech/` (`sc-domain:aidigitools.tech`)  
**ChatGPT Project Thread:** `https://chatgpt.com/g/g-p-6b3378daed388191b4390a4e25732686-aidigitools-2027-recovery-growth/c/6b3378e5-c900-83ee-857f-bd6a49b08569`

---

## 1. Authenticated Live Baseline (Observed December 29, 2026)

### Google Search Console (`sc-domain:aidigitools.tech`)
- **Performance (Web):** 24h = `1` click / `1` impr; 7d = `2` clicks / `8` impr; 28d = `4` clicks / `29` impr; 3m = `14` clicks / `376` impr (Pakistan: `12` clicks / `142` impr).
- **Top 3-Month Queries:** Wallet names (`"sadapay"` 33, `"nayapay"` 28, `"jazzcash"` 11, `"easypaisa"` 6) instead of Pakistani buyer AI tool queries.
- **Indexing (`14` Indexed vs `95` Not Indexed):**
  - `48` **Crawled – currently not indexed** (Validation Failed Dec 22, 2026 — includes `claude-pro.html`, `cursor-pro.html`, `midjourney.html`, `suno-ai.html`, `grok-ai.html`, `deals.html`, `guides/how-to-pay-for-ai-tools-in-pakistan.html`, `categories/coding.html`).
  - `44` **Discovered – currently not indexed** (Started Nov 27, 2026 — almost all `/blog/`, `/compare/`, `/best/`).
  - `2` **Page with redirect** (`http://aidigitools.tech/`, `http://aidigitools.tech/categories/vpn.html`).
  - `1` **Alternative page with proper canonical** (`https://aidigitools.tech/?utm_source=chatgpt.com`).
- **Crawl Stats (90d):** `1.86k` requests, `107 ms` avg response, `93%` Refresh vs `7%` Discovery, `61%` Image vs `27%` HTML.
- **Logo / Favicon Mismatch:** `sc-domain:aidigitools.tech` displays an old green/purple/blue "P"/swirl icon while `https://aidigitools.tech/` shows the current dark-navy "A" + upward orbit icon.
- **Links in GSC:** `6` external links (`2ip.io`, `medium.com`, `2ip.ru`, `f6s.com`), `1` internal link shown.

### Google Analytics 4 (`AIDigiTools Production` — `a414293126p561800932`)
- **90-Day Totals (`30 Sept – 28 Dec 2026`):** `588` sessions, `238` engaged (`40.48%`), `3,368` events, `102.00` key events.
- **#1 Converting Channel:** `chatgpt.com / ai-assistant` = `128` sessions (`21.77%`), `72.66%` engagement, **`49.00` key events (`48.04%` of all conversions!)**.
- **#1 Converting Geography:** **Pakistan** = `118` users (`27.44%`), `64.61%` engagement, `7m 16s` avg engagement, **`76.00` key events (`74.51%` of all conversions!)**.
- **Top Converting Product Page:** `/tools/claude-pro.html` (`63` views, `18.00` key events = `28.6%`).

### Bing Webmaster Tools (`https://aidigitools.tech/`)
- **Search Performance (3m):** `5` clicks, `206` impressions, `2.43%` CTR, `122` ranking keywords (`claude pro pakistan easypaisa` pos `1.0`, `buy ai tools in pakistan online` pos `1.0`, `claude pro price in pakistan` pos `6.83`).
- **AI Performance (`Microsoft Copilots and Partners`):** **`47` total citations** (spiking to `16` citations on Dec 24).

### Ahrefs (`Aidigitools` — Project `10922222`)
- **Authority:** `DR 0`, `UR 0`, `55` backlinks across `52` referring domains (`49/52` are spam `.xyz`/`.shop`/`.online` domains), `0` organic keywords.
- **Site Audit:** Health Score `98`, AI Discoverability `95`.
- **Technical Errors Found:**
  1. Broken CSS `../assets/css/styles.css` (`404`) on `tools/gemini-advanced.html`.
  2. Google Rich Results validation errors on `tools/gemini-advanced.html` & `tools/deepseek-pro.html` (both emitted `@type: "SoftwareApplication"` without `offers` / `aggregateRating`).

---

## 2. Competitor Reverse-Engineering & Keyword Gap Priorities

Benchmarked against Pakistani AI tool resellers (`aitoolspak.com`, `aitoolspak.tech`, `subspk.com`, `paktools.store`, `digiteazy.com`, `metastore.pk`):
- **Competitor Strengths:** Short transactional buyer titles (`<Tool> Price in Pakistan — EasyPaisa / JazzCash`), clean above-the-fold PKR pricing, and dedicated local payment framing.
- **Competitor Weaknesses (AIDigiTools Advantages):** Competitors fail to disclose FY 2026–27 FBR Section 236Y (`0.50% ATL / 1.00% Non-ATL`), SadaPay `6.96%` fee math, Apple App Store Pakistan rates (`Rs. 4,900/mo`), account-ownership distinctions, or NDA/data-residency caveats — which is exactly why `chatgpt.com` and Microsoft Copilot already cite AIDigiTools (`49` GA4 key events + `47` Bing Copilot citations).
- **Priority Buyer Keywords (P0–P1):**
  - `chatgpt plus price in pakistan` -> `/tools/chatgpt-plus.html`
  - `claude pro price in pakistan`, `claude pro easypaisa` -> `/tools/claude-pro.html`
  - `canva pro price in pakistan` -> `/tools/canva-pro.html`
  - `cursor pro pakistan` -> `/tools/cursor-pro.html`
  - `midjourney price in pakistan` -> `/tools/midjourney.html`
  - `how to pay for ai tools in pakistan` -> `/guides/how-to-pay-for-ai-tools-in-pakistan.html`

---

## 3. Executed Codebase Fixes (December 29, 2026)

1. **P0 Broken CSS & Font Blocking Repaired (`tools/gemini-advanced.html`):** Replaced broken `../assets/css/styles.css` (`404`) and external Google Fonts `<link>` with `../assets/style.css?v=2.9`.
2. **P0 Google Rich Results Errors Repaired (`tools/gemini-advanced.html` & `tools/deepseek-pro.html`):**
   - Removed redundant `@type: "SoftwareApplication"` (`#software`) from `tools/gemini-advanced.html` (retaining valid `@type: "Product"` with full `offers`).
   - Replaced `@type: "SoftwareApplication"` on informational guide `tools/deepseek-pro.html` with `@type: "TechArticle"` (`#article`).
3. **P0 Favicon / Logo Cache-Bust (`index.html` + `robots.txt`):** Prioritized `/favicon-96x96.png?v=20261229`, `/favicon-192x192.png?v=20261229`, `/favicon-48x48.png?v=20261229`, and `/favicon.ico?v=20261229` on `index.html`, and added explicit `User-agent: Googlebot-Image` `Allow: /` in `robots.txt` (`OAI-SearchBot` already explicitly allowed).
4. **P1 Indexing Recovery Registry Created:** Generated `docs/audits_2027/INDEXING_MASTER_REGISTRY.csv` mapping all `102` canonical sitemap URLs to GSC priority recovery batches (`Batch 1–7`).

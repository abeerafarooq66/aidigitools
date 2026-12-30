# AIDigiTools — 2027 Master Operations & Growth Plan (Dec 30, 2026)

**Property:** `https://aidigitools.tech/` (`sc-domain:aidigitools.tech`)  
**Scope:** SEO, AEO, AIO, GEO, SXO, LLM, LLMS, LLMO across GSC, Bing Webmaster Tools, GA4, Google Merchant Center, and Cloudflare.

---

## 1. Live Cross-Platform Baseline (Verified Dec 30, 2026)

| Platform | Verified Live Telemetry | Key Issue / Opportunity |
|---|---|---|
| **Google Search Console** | `14` Indexed / `95` Not indexed; `sitemap.xml` = `Success` (`102` pages, last read `30 Dec 2026`). **`Crawled – not indexed` (`48`) validation restarted `30/12/2026`** (`PENDING: 48, FAILED: 0`). **`11` priority URLs requested for indexing** (`canva-pro`, `gemini-advanced`, `deepseek-pro` were previously `URL is unknown to Google`). | Quota hit on #12 (`categories/coding.html`). Queue remaining 4 tomorrow. Old sidebar favicon refreshes after `/` re-crawl (`?v=20261229` + `Googlebot-Image` allowed). |
| **Bing Webmaster Tools** | 3M: `6` clicks, `214` impr, `2.8%` CTR, `128` ranking keywords. **AI Performance: `47` Microsoft Copilot citations** (`grok-ai` 14, `/` 13, `capcut-pro` 9, `claude-pro` 7, `how-to-pay` 2, `chatgpt-plus` 1, `adobe-cc` 1). Site Scan: `0` errors / `0` warnings. | `1` High recommendation (`Title too long` — check after `6424ff1` re-crawl) + `1` Moderate (`inbound links from high-quality domains`). IndexNow had **`44.7K` noisy resubmissions** — switch to changed-URL-only dispatches. |
| **Google Analytics 4** | 90d: `599` sessions, `243` engaged (`40.57%`), `3,473` events, `110` raw key events. **#1 converting channel: `AI Assistant` (`131` sessions, `72.52%` ER, `57` raw key events)**. **#1 geography: Pakistan (`121` users, `64.37%` ER, `7m 06s` avg time, `76` raw key events)**. | **FIXED IN CODE (Dec 30):** Removed 3 duplicate GA4 event pairs (`whatsapp_click`, `quick_order_click`, `select_payment_rail`) that doubled `wa_concierge_checkout` (`53+53=106/110`), `initiate_quick_order`, and `payment_rail_selected`. |
| **Google Merchant Center** | Account `5888946609` verified; **`0` products uploaded**; **Active `Misrepresentation` account-level policy flag** (appeal button disabled). | Per official Google policy, **monthly SaaS, streaming & agency services are UNSUPPORTED** in Shopping ads. Only **annual prepaid software licenses** qualify. Fix business identity/transparency checks first; never upload monthly/shared/service SKUs. |
| **Cloudflare** | Paused at sign-in (`Chrome Tab 7`, `abeerafarooq731@gmail.com` via GitHub). | Pending user login: disable **Scrape Shield → Email Address Obfuscation**, verify **Always Use HTTPS**, confirm Bot/AI Crawl Control allows `Googlebot`, `Googlebot-Image`, `Bingbot`, `OAI-SearchBot`. |

---

## 2. Official Google Documentation Alignment (2026–2027)
1. **AI Overviews & AI Mode:** No separate "AI schema" exists. Rankings and citations come from clean standard JSON-LD, indexed entities, strong E-E-A-T, and comprehensive sub-query ("query fan-out") coverage — all live across `102/102` sitemap URLs.
2. **Merchant Listings:** Only prepaid **annual** software subscriptions (mapped to annual cost in `price`, NOT `subscription_cost`) are eligible for Shopping ads. Monthly SaaS, streaming, and agency services must stay **out** of Merchant Center feeds.

---

## 3. Codebase Fixes Shipped (Dec 30, 2026)
- **[services.html](../../services.html):** Added a **Plain-English Quick Decision Table** ("Not sure which service you need? Find yours in 10 seconds") mapping everyday customer problems directly to services, deliverables, and starting PKR pricing with zero tech jargon.
- **[assets/analytics-events.js](../../assets/analytics-events.js) & [assets/cart.js](../../assets/cart.js):** Eliminated all 3 duplicate GA4 event fires (`whatsapp_click`, `quick_order_click`, `select_payment_rail`) so `wa_concierge_checkout`, `initiate_quick_order`, and `payment_rail_selected` fire exactly once per user action. Updated `scripts/verify_live_site.js` to match.

---

## 4. Prioritized Next Actions (Execution Roadmap)
1. **Immediate (Today):** User signs in to Cloudflare (Tab 7) -> Disable Email Address Obfuscation, verify Always Use HTTPS & AI crawler rules.
2. **Daily Quota Reset (Tomorrow):** Request GSC indexing for the remaining 4 queued URLs (`categories/coding.html`, `guides/how-to-pay-for-ai-tools-in-pakistan.html`, `blog/how-to-pay-for-midjourney-in-pakistan-without-credit-card.html`, `blog/runway-gen3-vs-capcut-pro-video-comparison.html`).
3. **Off-Page Authority (`DR 0 → DR 20+`):** Publish the ready profiles/articles in `backlinks/READY_TO_PUBLISH_BACKLINKS.md` (Product Hunt, AlternativeTo, GitHub, Medium, Kaggle) to fix both Google low-authority holding and Bing's Moderate inbound-link warning.
4. **GA4 & Merchant Hygiene:** Mark only `wa_concierge_checkout` as the primary conversion key event in GA4 Admin; keep `/` vs `/index.html` canonicalized (301 redirect `/index.html` → `/` at Cloudflare Edge Rule). Do NOT push monthly/service SKUs to Merchant Center `5888946609`.

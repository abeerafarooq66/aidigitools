# Page #19 / 102 Audit Log — `tools/semrush-guru.html`

- **URL:** `https://aidigitools.tech/tools/semrush-guru.html`
- **Audit Date:** `2026-12-21`
- **Collaborator:** ChatGPT Chrome (`https://chatgpt.com/c/6b2880f4-9fcc-83ec-8f13-885b7dfa4193`) + live `search_web` verification
- **Status:** Completed (`0` regression/SEO/prelaunch errors)

## Key Defects Found & Fixed
1. **Removed Duplicate Plan Card, Duplicate DOM ID & Duplicate JSON-LD Offer (`P0`):**
   - `PLAN-SEMRUSH-GURU-1M` was rendered twice in HTML (`#plan-PLAN-SEMRUSH-GURU-1M`), twice in JSON-LD `offers[]`, and twice in the Seat Mode box. Removed the duplicate and added duplicate-SKU & duplicate-DOM-ID detection to `scripts/test_commercial_fact_consistency.js`.
2. **Corrected Official Pricing & Starting Price Consistency (`P0`):**
   - Fixed the Quick Answer error attributing `$139.95` (Pro) to Guru (`$249.95/mo`). Updated `assets/cart.js` `starting_price_pkr` from `2500` to `1900` (`PLAN-SEMRUSH-PRO-1M`) and synced `index.html` so `cart.js`, `index.html`, `pricing.md`, and JSON-LD all agree on `Rs. 1,900` starting price.
3. **Traditional SEO Toolkit vs. Semrush One (SEO + AI Search) & 2026 Features (`P0`):**
   - Added complete 2026 pricing and quota tables for Pro (`$139.95`), Guru (`$249.95`), Business (`$499.95`), **Semrush One** (`SEO $139`, `Starter $199`, `Pro+ $299`, `Advanced $549`), and **AI Visibility Toolkit** (`$99/mo/domain`), plus **FY 2026–27 Section 236Y + SadaPay `6.96%`** PKR estimates at `Rs. 280/USD`.
   - Updated **Content Studio** naming (formerly Content Toolkit), qualified **Historical Data** (varies by database), separated **Pro Reports ($20/mo/report)**, **API units**, and **MCP access**.
4. **Confidentiality, ToS & AI-Export Compliance + Drawer Fallback (`P0/P1`):**
   - Replaced contradictory `"Shared Dedicated Suite"` ownership label, added warnings against connecting confidential client GSC/GA4 accounts to untrusted shared workspaces or feeding proprietary Semrush exports into external LLM training datasets, pointed `MerchantReturnPolicy` to `refunds.html`, linked `warranty.html`, fixed `"Compare 1 Plan"` -> `"Compare Semrush Plans"`, and fixed the `#cartDrawer` fallback (`ChatGPT Plus / OpenAI / Rs. 2,300` -> `Semrush Pro & Guru / Semrush / Rs. 1,900 PKR`).

# Page #26 / 102 Audit Log — `categories/coding.html`

- **URL:** `https://aidigitools.tech/categories/coding.html`
- **Audit Date:** `2026-12-21`
- **Collaborator:** ChatGPT Chrome (`https://chatgpt.com/c/6b2880f4-9fcc-83ec-8f13-885b7dfa4193`)
- **Status:** Completed (`0` regression/SEO/prelaunch/category-consistency errors)

## Key Defects Found & Fixed
1. **Resolved 7 Commercial Discrepancies Across Table, `cart.js` & `pricing.md` (`P0`):**
   - Fixed **n8n Cloud Starter** (`Rs. 6,500/mo` -> `Rs. 6,500 PKR*` / **`365 days (1 year)`** in both `categories/coding.html` and `pricing.md`).
   - Fixed **GitHub Copilot** (`Rs. 1,800` -> `Rs. 1,500*`), **JetBrains All Products Pack** (`Rs. 5,500` -> `Rs. 2,500*`), **Replit Core** (`Rs. 3,200` -> `Rs. 2,800*`), and **OpenAI Codex** (`Rs. 2,100` -> `Rs. 600*` usage-based API credit tier).
   - Removed active commercial prices (`Rs. 1,400` / `Rs. 2,200`) and delivery promises for held products **DeepSeek Platform** (`Free chat; metered API` / `Orders Paused`) and **Claude Artifacts** (`Included with Claude` / `Orders Paused`), and updated `PLAN-ARTIFACTS-1M` in `assets/cart.js` to `OutOfStock`.
2. **Synchronized `CollectionPage.itemListElement` Order & Created CI Guard (`P0/P1`):**
   - Fixed the reversed JetBrains/Replit order so `CollectionPage.mainEntity.itemListElement` matches the visible 11-row table `1:1`.
   - Created `scripts/test_category_commercial_consistency.js` to validate every `categories/coding.html` row's price, billing period, held status, and `ItemList` order against `assets/cart.js` and `HELD_PRODUCTS`.
3. **Corrected Tax Rate, Outdated Models & Developer Security (`P0/P1`):**
   - Replaced the false `"16 percent withholding taxes"` claim in visible FAQs and JSON-LD with **FY 2026–27 Section 236Y (`0.5%` ATL / `1.0%` Non-ATL) + SadaPay `6.96%` (~`7.46%` / `7.96%`)**.
   - Fixed broken `"OpenAI o1 & OpenAI flagship & o3 models"` template text, updated DeepSeek to `R1 / V3.2`, updated Cursor to usage-based credit pool, and added the **Mandatory Developer & Repository Security Disclosure** (never paste confidential code, `.env` secrets, DB credentials, SSH keys, or GitHub tokens into shared accounts).
4. **Metadata, `<time>` Byline & Policy Links (`P1`):**
   - Updated `<title>`, `<h1>`, `og:*`, `twitter:*`, `Abeera Farooq` & `<time datetime="2026-12-21">` byline, and linked `warranty.html`, `refunds.html`, `privacy.html`, `shipping-policy.html`, `affiliate-disclosure.html`, `best/best-ai-coding-tools.html`, `compare/cursor-pro-vs-chatgpt-codex-pakistan.html`, and `services/n8n-workflow-automation.html`.

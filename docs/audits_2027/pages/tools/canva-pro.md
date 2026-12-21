# Page #008 Audit & Upgrade Log — `tools/canva-pro.html`

- **Target URL:** `https://aidigitools.tech/tools/canva-pro.html`
- **Page Type:** Commercial Product Page (Tier 1 Priority)
- **Audit & Implementation Date:** December 21, 2026
- **Verification Partner:** ChatGPT Chrome (`f64f395b-9ad8-49a7-bc8d-3d853e8a9e2f`) + Live Competitor Probing (`probe_page8_canva_pro.js`)

---

## 1. Live Competitor Benchmark (Pakistan SERP — Dec 21, 2026)

| Competitor / Source | Words | Listed Price / Offer | Key Positioning & Gaps |
|---|---:|---|---|
| **AIDigiTools (Before)** | 1,033 | Rs. 600/mo, Rs. 2,200/yr | Legacy `#cartDrawer`, missing `PLAN-CANVA-12M` JSON-LD `Offer`, inaccurate `1TB` & `100M+` specs, `"Unlimited commercial licensing"` |
| `aitoolspak.com/tool/canva` (+ `/product/canva/canva-edu`) | 2,673 + 1,229 | Rs. 1,144 (Edu) | High word count, Edu positioning without explicit institutional eligibility disclaimers |
| `substore.pk/product/canva-premium-subscription` | 2,242 | Rs. 399–2,499 | Multi-duration cards, weak FBR tax & warranty-gap transparency |
| `amazontoolsbuy.com/canva-pro` | 1,211 | PKR 500–9,200 | Wide reseller range without official Canva Pakistan tier breakdown |
| `subspk.com/products/canva-pro-1-month-pakistan/` | 1,028 | Rs. 989/mo | Higher monthly price; lacks Sec 236Y / SadaPay settlement math |
| `aitoolspak.tech/blog/canva-pro-price-pakistan/` | 542 | PKR 3,600 | Thin blog comparison; lacks structured `Offer` schema |

---

## 2. 8-Discipline Upgrade Checklist (2027 Standards)

### P0 Fixes Applied
1. **Quick Order Drawer & CTA Routing (`P0-01`):** Replaced legacy `#cartDrawer` / `openCartDrawer(event)` with the standard `cartBackdrop` + `cartDrawer` Quick Order modal and `openQuickOrderModal('canva-pro', 'PLAN-CANVA-1M' | 'PLAN-CANVA-12M')` across nav, hero, and plan cards.
2. **JSON-LD Multi-Offer Parity (`P0-02`):** Upgraded `Product.offers` to an array of 2 `Offer` objects (`PLAN-CANVA-1M` at `600` PKR, `PLAN-CANVA-12M` at `2200` PKR) with `OfferShippingDetails` (`PK`, `0` PKR, `0–1` DAY) and `MerchantReturnPolicy` pointing to `refunds.html`; removed conflicting USD `UnitPriceSpecification`. Extended `scripts/test_commercial_fact_consistency.js` to catch missing JSON-LD `Offer` entries for any visible `#plan-<SKU>` card.
3. **Official Canva Pakistan Entitlements & Lineup (`P0-03/04`):** Corrected outdated `1TB` / `100M+` claims to **100GB cloud storage**, **5 Brand Kits**, and **141M+ stock assets**; added official Canva Pakistan comparison table covering **Free (`Rs. 0`, `5GB`, `1` limited Brand Kit)**, **Pro (`Rs. 1,150/mo`)**, **Business (`Rs. 1,600/person/mo`, `100` Brand Kits)**, legacy **Teams** (closed to new signups), **Education / Campus / Nonprofits**, plus **Cora** and the **AI Pass** add-on.
4. **Commercial Licensing & AI Product Terms (`P0-05`):** Removed `"Unlimited commercial licensing"` and `"Unlimited Magic Studio AI tools"`; documented Canva's Content License Agreement (no standalone stock resale as-is, no trademark registration) and November 30, 2026 AI Product Terms.
5. **Annual 30-Day vs 365-Day Warranty Gap (`P0-06`):** Included `PLAN-CANVA-12M` (`Rs. 2,200`, `Rs. 183.33/mo` equivalent, `~69.4%` lower than `12 × Rs. 600`) in the Access Ownership card and plan card with explicit disclosure that days `31–365` fall outside the stated 30-day replacement warranty.
6. **FY 2026–27 FBR Sec 236Y & Cross-Border PKR Settlement (`P0-07`):** Removed `"Zero Forex Conversion Surcharges"`, `"within 15 minutes"` guarantee, `"1 to 2 hours"` support promise, `"Best Seller"`, `"Save 70%"`, and `"Enterprise features"`. Added disclosure that direct Canva PKR checkout can still trigger international acquiring fees (e.g. SadaPay `6%` / `~6.96%` incl. FED) plus FBR Section 236Y (`0.5%` ATL / `1%` Non-ATL).

### P1 / P2 Enhancements
- Updated `<title>` (`Canva Pro Price in Pakistan & Plans | AIDigiTools`), `H1` (`Canva Pro Price in Pakistan: Monthly & Annual Plans`), `dateModified` (`2026-12-21T18:00:00+05:00`), and `<time datetime="2026-12-21">`.
- Added direct policy links (`../warranty.html`, `../refunds.html`, `../shipping-policy.html`) and design cross-links (`adobe-creative-cloud.html`, `figma-pro.html`, `midjourney.html`, `gamma-app.html`).
- Synced `scripts/build_standard_llms_txt.js`, `llms.txt`, and `index.html` (`141M+` assets, `100 GB` storage, `5` Brand Kits).

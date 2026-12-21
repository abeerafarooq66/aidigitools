# 01. SEO Audit & 2027 Gap Analysis — `aidigitools.tech`

**Audit Date:** December 21, 2026 (2027 Readiness Standard)  
**Scope:** Full 105-file repository (`102` indexed sitemap URLs), GSC, Bing Webmaster Tools, Ahrefs (`10922222`), and Top 5 Pakistani Competitors.

---

## 1. Live Search Telemetry Baseline
- **Google Search Console (`Oct 25 – Dec 18, 2026`):** `12` clicks, `367` impressions, `3.3%` CTR, avg position `26.9`. Last 28 days (`Nov 21 – Dec 18`): `6` clicks, `53` impressions, `11.3%` CTR, avg position `11.7`.
- **GSC Indexation Coverage:** `14` indexed vs `95` not indexed (`48` Crawled - currently not indexed, `44` Discovered - currently not indexed, `2` Page with redirect, `1` Alternate page with proper canonical `?utm_source=chatgpt.com`).
- **Bing Webmaster (`3M`):** `5` clicks, `136` impressions, `84` buyer-intent keywords (`claude pro pakistan easypaisa` pos `1.00`, `claude pro with jazzcash` pos `2.00`, `chat gpt buy with easypisa` pos `2.00`, `suno ai subscription in pakistan` pos `3.00`, `cursor price in pakistan` pos `9.00`, `turnitin price for students pakistan` pos `10.00`).
- **Ahrefs:** DR `0`, `55` backlinks (`6` dofollow / `49` nofollow, `52` referring domains).

---

## 2. Technical & On-Page SEO Findings (Repo Verified)
| Check | Current State | 2027 Target | Gap / Action |
|---|---|---|---|
| **HTML Inventory & Sitemap** | `105` HTML files (`102` in `sitemap.xml`) | `102+` clean canonical URLs | `404.html`, `admin/meta-integration.html`, `data/previews/*` excluded properly |
| **Deprecated `HowTo` Schema** | `1` file (`guides/how-to-pay-for-ai-tools-in-pakistan.html`) | `0` deprecated `HowTo` blocks | Remove `HowTo` JSON-LD (deprecated Sept 2023); keep `TechArticle` + `FAQPage` |
| **`OfferShippingDetails` Schema** | `0 / 49` tool pages have it | `49 / 49` tool pages | `aitoolspak.tech` already ships `OfferShippingDetails` + `DefinedRegion(PK)` + `ShippingDeliveryTime(0-1d)` |
| **`MerchantReturnPolicy` Schema** | `54 / 54` Product/Offer blocks | `100%` | Already compliant (`MerchantReturnNotPermitted` for instant digital delivery) |
| **`WebSite.SearchAction`** | Present on `index.html` (`1`) | Present on `index.html` | Compliant; matches `aitoolspak.com` and `aitoolspak.tech` |
| **Thin Policy Pages (<300 words)** | `refunds.html` (`294`w), `warranty.html` (`293`w) | `>= 350` words + `FAQPage` | Expand both with clear SLA, JazzCash/Easypaisa refund timelines, and `FAQPage` schema |
| **Date Freshness (`2026-12`)** | `31` pages missing `2026-12` `dateModified` | `0` stale core/editorial pages | Update `dateModified` to `2026-12-21` across `index.html`, `deals.html`, `blog/*`, `compare/*`, `best/*`, `guides/*`, `categories/*` |
| **Cloudflare Email Obfuscation** | `14` `/cdn-cgi/l/email-protection` links flagged in Ahrefs | `0` obfuscated mailto links | User action: complete Cloudflare GitHub 2FA -> Scrape Shield -> Email Address Obfuscation OFF |

---

## 3. Competitor SEO Gap Matrix
- **`aitoolspak.tech`:** `233` sitemap URLs (`113` `/tools/*-pakistan/` + `115` blog posts) vs our `102` URLs. Uses `OfferShippingDetails`, `MerchantReturnPolicy`, `Person`, `BreadcrumbList`, `ItemList`.
- **`subspk.com`:** `1,788` sitemap URLs (massive programmatic long-tail), `0` JSON-LD schema on homepage.
- **`aitoolspak.com`:** `42` URLs, `WebSite.SearchAction`, `FAQPage`, split sitemaps (`sitemap-tools.xml`, `sitemap-products.xml`, `sitemap-faq.xml`).
- **Priority SEO Actions:**
  1. Add `OfferShippingDetails` to all `49` `tools/*.html` pages.
  2. Remove deprecated `HowTo` from `guides/how-to-pay-for-ai-tools-in-pakistan.html`.
  3. Refresh `dateModified` to `2026-12-21` across all `31` lagging pages.
  4. Expand `refunds.html` & `warranty.html` above `350` words + add `FAQPage`.
  5. Submit updated `sitemap.xml` URLs via `scripts/submit_indexnow.js` and request re-indexing in GSC for the `92` unindexed URLs (`48` Crawled + `44` Discovered) while building DR>20 dofollow links (Product Hunt, AlternativeTo, GitHub, Kaggle, Medium).


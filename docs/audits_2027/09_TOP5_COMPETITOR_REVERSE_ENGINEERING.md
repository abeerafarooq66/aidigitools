# 09. Top 5 Pakistani Competitors Reverse-Engineering & Gap Matrix

**Audit Date:** December 21, 2026  
**Method:** Live HTTPS probe (`probe_competitors.js` + `deep_2027_repo_inspector.js`) of homepage HTML, `robots.txt`, `llms.txt`, `sitemap.xml`, and JSON-LD `@type` graphs.

---

## 1. Live Comparison Table (Verified Dec 21, 2026)

| Metric | `aidigitools.tech` (Ours) | `aitoolspak.tech` | `aitoolspak.com` | `subspk.com` | `amazontoolsbuy.com` | `substore.pk` |
|---|---|---|---|---|---|---|
| **Home HTTP / Size** | `200` (static CF) | `200` / `128,257` B | `200` / `85,743` B | `200` / `255,469` B | `200` / `99,841` B | `200` / `44,950` B |
| **Sitemap URLs** | `102` | `233` (`113` tools + `115` blogs) | `42` | `1,788` | `46` | `58` |
| **`llms.txt`** | `200` (`11,151` B) | `200` (`16,823` B) | `200` (`3,659` B) | `404` | `404` | `200` (`1,945` B) |
| **`OAI-SearchBot` Allow** | **Yes** | **Yes** | No | No | No | No |
| **JSON-LD Schema Depth** | `WebPage`, `Organization`, `Product`, `Offer`, `MerchantReturnPolicy`, `FAQPage`, `SpeakableSpecification`, `Person`, `Service`, `SearchAction` | `Organization`, `Country`, `ContactPoint`, `MerchantReturnPolicy`, `Person`, `WebSite`, `SearchAction`, `WebPage`, `BreadcrumbList`, `ItemList`, `Product`, `Brand`, `Offer`, **`OfferShippingDetails`**, `DefinedRegion`, `MonetaryAmount`, `ShippingDeliveryTime`, `QuantitativeValue` | `Organization`, `ContactPoint`, `WebSite`, `SearchAction`, `EntryPoint`, `FAQPage`, `Question`, `Answer` | `[]` (None) | `Organization`, `Country`, `PostalAddress`, `ContactPoint`, `OpeningHoursSpecification`, `WebSite`, `FAQPage` | `Organization`, `ContactPoint` |

---

## 2. Competitor Strengths & Vulnerabilities Reverse-Engineered
1. **`aitoolspak.tech` (Closest Technical & GEO Rival):**
   - **Strengths:** `233` sitemap URLs, `16,823`-byte `llms.txt`, explicit `OAI-SearchBot` allow rule, and full `OfferShippingDetails` + `DefinedRegion(PK)` + `ShippingDeliveryTime` schema.
   - **Gaps we beat them on:** We have `agents.md` (`18,033` B), `llms-full.txt` (`46,103` B), `SpeakableSpecification` (`74` -> `105` pages), `417` `FAQPage` Q&As, and we are adding `pricing.md`, `.well-known/agent-card.json`, `Content-Signal`, and `49/49` `Access Ownership & Privacy Clarity` cards.
2. **`subspk.com` (Programmatic Scale Rival):**
   - **Strengths:** `1,788` sitemap URLs, massive `255,469`-byte homepage.
   - **Vulnerabilities:** `0` JSON-LD schemas on homepage, `404` on `/llms.txt`, no `OAI-SearchBot` rule. Completely unoptimized for 2027 GEO/LLMO/AEO.
3. **`aitoolspak.com`:**
   - **Strengths:** Clean `WebSite.SearchAction`, `FAQPage`, split sitemaps (`sitemap-tools.xml`, `sitemap-products.xml`, `sitemap-faq.xml`), `/ai-subscription-price-index-pakistan`.
   - **Vulnerabilities:** Small `llms.txt` (`3,659` B), no `OAI-SearchBot` rule, `42` URLs.
4. **`amazontoolsbuy.com`:**
   - **Strengths:** `PostalAddress`, `OpeningHoursSpecification`, `FAQPage`.
   - **Vulnerabilities:** `404` on `/llms.txt`, no `OAI-SearchBot` rule, no `Product`/`Offer` schema on homepage.
5. **`substore.pk`:**
   - **Strengths:** Has `llms.txt` (`1,945` B) with clear disclaimer.
   - **Vulnerabilities:** Minimal schema (`Organization`, `ContactPoint` only), no `OAI-SearchBot` rule, `58` URLs.

---

## 3. Winning 2027 Action Summary
Closing `OfferShippingDetails` (`49/49`), `Access Ownership & Privacy Clarity` (`49/49`), `SpeakableSpecification` (`+31` pages), `dateModified` (`2026-12-21`), stale model updates, `pricing.md`, `.well-known/agent-card.json`, `Content-Signal`, and removing deprecated `HowTo` puts `aidigitools.tech` technically ahead of **all 5** Pakistani competitors across every 2027 discipline.


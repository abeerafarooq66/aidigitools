# Page #009 Audit & Upgrade Log — `tools/capcut-pro.html`

- **Target URL:** `https://aidigitools.tech/tools/capcut-pro.html`
- **Page Type:** Commercial Product Page (Tier 1 Priority)
- **Audit & Implementation Date:** December 21, 2026
- **Verification Partner:** ChatGPT Chrome (`b191e31c-9d23-4a3e-aca2-78b818e51037`) + Live Web Search (`capcut.com` & Pakistani resellers)

---

## 1. Live Competitor & Official Benchmark (Dec 21, 2026)

| Source | Price Range | Notes |
|---|---|---|
| **Official CapCut (2026)** | Free (`$0`), Standard (`~$9.99/mo`), Pro (`$19.99/mo` / `$179.99/yr`), Ultra (`$79/mo` / `$900/yr`), Teams (`$12.49/seat/mo`) | Pro includes 1 TB cloud storage, up to 4K/60fps exports, and 1,200 monthly AI credits reference (regional variance e.g. 800 credits) |
| **PK Local Resellers** (MalikDataCentre, PakTools, GetCheapTools, DIO Pakistan, Neurotronix) | 1M: `PKR 600–1,500`; 12M: `PKR 11,500–13,500` | Wide variance between shared seats, team invites, and private accounts |
| **AIDigiTools** | `PLAN-CAPCUT-1M`: `Rs. 950 PKR/mo`; `PLAN-CAPCUT-12M`: `Rs. 5,900 PKR/yr` (`Rs. 491.67/mo` equiv.) | Written seat-mode confirmation on WhatsApp, 30-day replacement warranty |

---

## 2. 8-Discipline Upgrade Checklist (2027 Standards)

### P0 Fixes Applied
1. **Official Pricing & Entitlements (`P0-01/02`):** Replaced outdated `$9.99 Pro` / `~Rs. 3,021` and `100GB` storage claims with the official 2026 lineup (`Free`, `Standard ~$9.99`, `Pro $19.99/mo`, `Ultra $79/mo`, `Teams $12.49/seat/mo`), **1 TB** cloud storage reference, and **1,200 monthly AI credits** reference (noting regional variance and non-rollover subscription expiry).
2. **Removed Unsupported Claims (`P0-02/08`):** Removed `"Unlimited 4K exports"`, `"Zero Forex Conversion Surcharges"`, `"Top for Creators"`, `"Save 48%"`, `"100% 30-Day Full Replacement Warranty"`, `"within 15 minutes"` guarantee, and `"within 1 to 2 hours"` support promise.
3. **Account Ownership & Project Recovery (`P0-03`):** Added explicit disclosure that seat mode is confirmed in writing on WhatsApp before payment, and replacement accounts restore Pro entitlement rather than cloud projects/drafts/credits tied to a prior seat.
4. **Commercial Music & Materials License (`P0-04`):** Clarified that ordinary CapCut Sounds are personal/non-commercial, and **Commercial Sounds** are licensed primarily for CapCut, TikTok, and TikTok for Business under CapCut's Materials License Agreement (commercial YouTube or Meta ads may require separate rights).
5. **Annual 30-Day vs 335-Day Warranty Gap (`P0-05`):** Disclosed that `PLAN-CAPCUT-12M` (`Rs. 5,900`, `~48.25%` lower than `12 × Rs. 950 = Rs. 11,400`) covers days `1–30` under warranty and leaves days `31–365` outside the stated warranty window.
6. **FY 2026–27 FBR Sec 236Y & SadaPay Math (`P0-06`):** Added illustrative PKR card totals (`~Rs. 6,015/mo` on `$19.99` Pro at `~280` PKR/USD + `6.96%` SadaPay incl. FED + `0.5%` ATL / `1%` Non-ATL Sec 236Y).
7. **Static Quick Order Drawer Fallback (`P0-07`):** Replaced stale `ChatGPT Plus / OpenAI / Rs. 2,300 PKR` fallback values in `#cartDrawer` with `CapCut Pro / ByteDance / ../assets/product-logos/capcut-pro.svg / Rs. 950 PKR`.

### P1 Enhancements
- Updated `<title>` (`CapCut Pro Price in Pakistan & Plans | AIDigiTools`), `H1` (`CapCut Pro Price in Pakistan: Monthly & Annual Plans`), `dateModified` (`2026-12-21T18:00:00+05:00`), and author byline (`Abeera Farooq`, `<time datetime="2026-12-21">`).
- Updated `MerchantReturnPolicy` in JSON-LD to `https://aidigitools.tech/refunds.html` and synced 5 FAQs in `FAQPage`.
- Added direct policy links (`../warranty.html`, `../refunds.html`, `../shipping-policy.html`) and video cross-links (`runway-gen3.html`, `kling-ai.html`, `suno-ai.html`, `elevenlabs-creator.html`).
- Synced `scripts/build_standard_llms_txt.js`, `llms.txt`, and `llms-full.txt`.

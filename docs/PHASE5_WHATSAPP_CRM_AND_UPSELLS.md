# AIDigiTools — Phase 5: WhatsApp CRM, Attribution & High-Ticket Upsells

## 1. Automated WhatsApp Order Attribution (`[REF: slug | source]`)
`assets/cart.js` automatically captures the visitor's acquisition source (`utm_source` or external `referrer` hostname like `chatgpt.com`, `google.com`, `indiehackers.com`, falling back to `direct`) in `sessionStorage` and appends it to every Quick Order checkout message:
- Example: `[REF: suno-ai | chatgpt.com]`

### Simple Paid Order Sheet Log
Track actual PKR revenue in Google Sheets with 5 columns:
`Date | Customer Phone / Name | Tool & Plan | [REF] Source | Paid PKR`

This lets you measure which channel (`chatgpt.com`, `google`, `indiehackers`, `facebook`, `whatsapp_catalog`) produces actual cash orders (`purchase`), not just clicks.

---

## 2. 25-Day Renewal Retention Playbook (Turn 1-Month Buyers into 3M/12M)
Send on Day 25 via WhatsApp Business (`+92 332 6861112`):

> "Salam [Name]! Aap ki [Tool Name] subscription ke 5 din baqi hain. Agar aap agla month ya 3-Month plan (5% discount) renew karna chahte hain to bata dein taake access bina interruption ke continue rahe — SadaPay / EasyPaisa / Raast par instant activation available hai."

---

## 3. High-Ticket B2B Service Upsell Matrix
Map low-ticket tool/report buyers to high-margin services listed in `llms.txt`:

| Initial Purchase | Follow-Up Upsell Offer | Service Price |
|---|---|---|
| Turnitin Report (`Rs. 450`) / Student Account (`Rs. 2,800`) | **AI Content Humanization** (`services/ai-content-humanization.html`) | From `Rs. 1,499` |
| Cursor Pro (`Rs. 3,800`) / OpenAI Codex (`Rs. 600`) | **Google Play 20 Testers** (`services/google-play-20-testers.html`) or **Vibe Coding Rescue** (`services/vibe-coding-rescue.html`) | `Rs. 8,500` – `Rs. 25,000` |
| n8n Automation (`Rs. 1,800`) / Agency Buyers | **n8n Workflow Automation** (`services/n8n-workflow-automation.html`) or **WhatsApp Bot** (`services/whatsapp-automation.html`) | `Rs. 28,000` – `Rs. 35,000` |
| Any Startup / Agency Founder | **Zero-Cost Custom Business Email** (`services/zero-cost-custom-email.html`) or **Startup Launch Package** (`services/launch-package.html`) | `Rs. 4,500` – `Rs. 75,000` |

### Sample Developer Upsell Script (Send 48h After Cursor Pro Delivery):
> "Salam [Name]! Umeed hai Cursor Pro smoothly chal raha hoga. Hum Pakistani devs/agencies ke liye **Google Play 20 Testers (14-Day Closed Testing — Rs. 8,500)** aur **Vibe Coding Production Rescue / Coolify VPS setup** bhi karte hain. Agar kisi client app ya deployment mein help chahiye ho to zaroor batayein."

---

## 4. Scheduled Domain Registrar Milestone (`aidigitools.tech`)
- **Current Registrar:** Namify (`https://namify.get.tech/`) — Domain Contact & Account Email both aligned to `abeerafarooq731@gmail.com`.
- **60-Day ICANN Registration Lock Ends:** **December 18, 2026** (60 days from Oct 19, 2026).
- **Action Item (Post-Dec 18, 2026 / Post-Jan 31, 2027 if Change-of-Registrant lock applies):** Check Namify `Domain security` → unlock `Transfer Lock`, copy `Transfer Code (EPP)`, and evaluate transferring `aidigitools.tech` directly to **Cloudflare Registrar** or **Namecheap** under `abeerafarooq731@gmail.com` for unified DNS + domain billing.

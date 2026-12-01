# AIDigiTools — UTM Attribution & Tracking Convention

Use these standardized UTM parameters on all external, community, social, and catalog links so traffic stops collapsing into `(direct) / (none)` in Google Analytics (`AIDigiTools Production` / `G-NE094X2Q7H`).

## Naming Rules
- **Lowercase only**, underscores (`_`) instead of spaces.
- Never put UTM parameters on internal website links (breaks session attribution).
- Always link to the canonical root `/` (never `/index.html`).

| Channel | `utm_source` | `utm_medium` | `utm_campaign` Examples |
|---|---|---|---|
| IndieHackers | `indiehackers` | `referral` | `founder_post`, `launch_update` |
| Facebook Group / Page | `facebook` | `social` | `pkr_pricing_reel`, `freelancer_group` |
| Instagram Bio / Reels | `instagram` | `social` | `bio_link`, `suno_reel` |
| WhatsApp Catalog / Bio | `whatsapp_catalog` | `catalog` | `tool_listing`, `profile_bio` |
| YouTube Shorts / Video | `youtube` | `video` | `claude_pro_pk`, `suno_ai_demo` |
| LinkedIn Post / Profile | `linkedin` | `social` | `b2b_services`, `saas_savings` |
| Reddit Comment / Post | `reddit` | `community` | `pak_freelancers`, `ai_coding` |

## Ready-to-Use URLs
- **Homepage (Instagram Bio):** `https://aidigitools.tech/?utm_source=instagram&utm_medium=social&utm_campaign=bio_link`
- **Homepage (WhatsApp Profile):** `https://aidigitools.tech/?utm_source=whatsapp_catalog&utm_medium=catalog&utm_campaign=profile_bio`
- **Suno AI (Reels / Shorts):** `https://aidigitools.tech/tools/suno-ai.html?utm_source=youtube&utm_medium=video&utm_campaign=suno_ai_demo`
- **Claude Pro (IndieHackers / LinkedIn):** `https://aidigitools.tech/tools/claude-pro.html?utm_source=indiehackers&utm_medium=referral&utm_campaign=claude_pro_pk`
- **Turnitin Student (Facebook / Uni Groups):** `https://aidigitools.tech/tools/turnitin-student.html?utm_source=facebook&utm_medium=social&utm_campaign=turnitin_pk`
- **Services Hub (LinkedIn B2B):** `https://aidigitools.tech/services.html?utm_source=linkedin&utm_medium=social&utm_campaign=b2b_services`

(function () {
'use strict';
var TOOLS_DATA = {
  "youtube-premium": {
    "slug": "youtube-premium",
    "name": "YouTube Premium",
    "brand": "Google / YouTube",
    "vendor": "YouTube & Google Inc.",
    "cat": "Streaming & Entertainment",
    "icon": "assets/product-logos/youtube-premium.svg",
    "desc": "Ad-free video streaming across mobile, TV, and desktop with background playback, offline downloads, and full YouTube Music Premium.",
    "url": "tools/youtube-premium.html",
    "starting_price_pkr": 750,
    "starting_price_usd": 2.8,
    "plans": [
      {
        "plan_id": "PLAN-YT-IND-1M",
        "name": "Individual (1 Month)",
        "plan_type": "Individual",
        "duration": "1 Month (30 Days)",
        "seats": "1 User Account",
        "price_pkr": 750,
        "price_usd": 2.8,
        "features": [
          "100% Ad-free video playback",
          "Background audio while using other apps",
          "Offline 1080p/4K downloads",
          "YouTube Music Premium included"
        ],
        "limits": "Personal account activation; single concurrent stream",
        "badge": "Most Popular",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-YT-FAM-1M",
        "name": "Family Plan (1 Month)",
        "plan_type": "Family",
        "duration": "1 Month (30 Days)",
        "seats": "Up to 5 Family Members",
        "price_pkr": 1450,
        "price_usd": 5.2,
        "features": [
          "5 Independent member profiles with private histories",
          "Ad-free streaming across all household devices",
          "5x YouTube Music Premium accounts",
          "Offline downloads on each member device"
        ],
        "limits": "All members must reside in the same country/region",
        "badge": "Best Value",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-YT-ANN-12M",
        "name": "Individual Annual (12 Months)",
        "plan_type": "Annual Individual",
        "duration": "12 Months (365 Days)",
        "seats": "1 User Account",
        "price_pkr": 7500,
        "price_usd": 27,
        "features": [
          "Full 365 days uninterrupted ad-free playback",
          "Includes YouTube Music Premium for 1 year",
          "Zero monthly renewal friction",
          "30-day replacement warranty support"
        ],
        "limits": "Fixed term subscription; non-transferable",
        "badge": "Save 16%",
        "availability": "InStock"
      }
    ]
  },
  "chatgpt-plus": {
    "slug": "chatgpt-plus",
    "name": "ChatGPT Plus",
    "brand": "OpenAI",
    "vendor": "OpenAI Enterprise Systems",
    "cat": "AI Assistant & LLM",
    "icon": "assets/product-logos/chatgpt-plus.svg",
    "desc": "Frontier AI reasoning, Canvas interactive coding workspace, DALL-E image generation, Advanced Voice Mode, and custom GPT builder.",
    "url": "tools/chatgpt-plus.html",
    "starting_price_pkr": 2300,
    "starting_price_usd": 8,
    "plans": [
      {
        "plan_id": "PLAN-GPT-PLUS-1M",
        "name": "ChatGPT Plus (1 Month)",
        "plan_type": "Individual",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 2300,
        "price_usd": 8,
        "features": [
          "Access to OpenAI o1 & GPT-4o, o1/o3 reasoning, and GPT-4o fallback",
          "Advanced Voice Mode on iOS & Android",
          "DALL-E image generation & Canvas visual synthesis",
          "File analysis, web browsing & custom GPTs"
        ],
        "limits": "Standard OpenAI message frequency caps apply",
        "badge": "Most Popular",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-GPT-TEAM-1M",
        "name": "ChatGPT Team Workspace (1 Month)",
        "plan_type": "Team Workspace",
        "duration": "1 Month (30 Days)",
        "seats": "Team Shared Workspace",
        "price_pkr": 4800,
        "price_usd": 17,
        "features": [
          "Higher message limits on OpenAI o1 & GPT-4o and o1/o3",
          "Dedicated collaborative workspace & admin console",
          "Shared custom GPTs within organization",
          "Zero model training on proprietary business data"
        ],
        "limits": "Team workspace terms apply",
        "badge": "Business Grade",
        "availability": "InStock"
      }
    ]
  },
  "claude-pro": {
    "slug": "claude-pro",
    "name": "Claude Pro",
    "brand": "Anthropic",
    "vendor": "Anthropic AI Systems",
    "cat": "AI Assistant & LLM",
    "icon": "assets/product-logos/claude-pro.svg",
    "desc": "Frontier technical reasoning, 200K token context window, Projects workspace, Artifacts rendering, and priority server access.",
    "url": "tools/claude-pro.html",
    "starting_price_pkr": 2500,
    "starting_price_usd": 9,
    "plans": [
      {
        "plan_id": "PLAN-CLAUDE-PRO-1M",
        "name": "Claude Pro (1 Month)",
        "plan_type": "Individual",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 2500,
        "price_usd": 9,
        "features": [
          "5x higher usage limits vs free Claude tier",
          "Claude 3.5 Sonnet & Claude 3.5 Haiku models",
          "Interactive split-screen Artifacts live runner",
          "Early access to new Anthropic features"
        ],
        "limits": "Subject to Anthropic rolling message limits",
        "badge": "Top for Coding",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-CLAUDE-TEAM-1M",
        "name": "Claude Team (1 Month)",
        "plan_type": "Team Workspace",
        "duration": "1 Month (30 Days)",
        "seats": "Workspace Seat",
        "price_pkr": 5200,
        "price_usd": 18.5,
        "features": [
          "Higher per-user usage limits on Sonnet",
          "Team management & centralized billing",
          "Collaborative project sharing & prompt libraries",
          "Enterprise privacy guarantees"
        ],
        "limits": "Requires organization workspace setup",
        "badge": "Team Collab",
        "availability": "InStock"
      }
    ]
  },
  "canva-pro": {
    "slug": "canva-pro",
    "name": "Canva Pro",
    "brand": "Canva",
    "vendor": "Canva Design Platform",
    "cat": "Design & Creative",
    "icon": "assets/product-logos/canva-pro.svg",
    "desc": "Professional visual design suite with 100M+ premium stock assets, 1 TB cloud storage, Brand Kits, and Magic Studio AI editing.",
    "url": "tools/canva-pro.html",
    "starting_price_pkr": 600,
    "starting_price_usd": 2.5,
    "plans": [
      {
        "plan_id": "PLAN-CANVA-1M",
        "name": "Canva Pro (1 Month)",
        "plan_type": "Monthly",
        "duration": "1 Month (30 Days)",
        "seats": "1 User Account",
        "price_pkr": 600,
        "price_usd": 2.5,
        "features": [
          "Unlimited 1-click Magic Background Remover",
          "100M+ premium stock photos, videos, and graphics",
          "1TB secure cloud storage for brand assets",
          "Brand Kit color palettes, logos, and custom fonts"
        ],
        "limits": "Individual Pro account email upgrade",
        "badge": "Best Seller",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-CANVA-12M",
        "name": "Canva Pro Annual (12 Months)",
        "plan_type": "Annual",
        "duration": "12 Months (365 Days)",
        "seats": "1 User Account",
        "price_pkr": 2200,
        "price_usd": 7.9,
        "features": [
          "Full 12 months uninterrupted Pro access",
          "Unlimited Magic Studio AI tools & downloads",
          "Complete Brand Kit & 1TB cloud storage",
          "30-day replacement warranty support"
        ],
        "limits": "Annual term with zero renewal hassles",
        "badge": "Save 70%",
        "availability": "InStock"
      }
    ]
  },
  "capcut-pro": {
    "slug": "capcut-pro",
    "name": "CapCut Pro",
    "brand": "ByteDance / CapCut",
    "vendor": "ByteDance Creative Studio",
    "cat": "AI Video & Audio",
    "icon": "assets/product-logos/capcut-pro.svg",
    "desc": "Advanced multi-track video editor with AI auto-captions, smart background removal, 4K 60fps exports, and premium motion transitions.",
    "url": "tools/capcut-pro.html",
    "starting_price_pkr": 950,
    "starting_price_usd": 3.5,
    "plans": [
      {
        "plan_id": "PLAN-CAPCUT-1M",
        "name": "CapCut Pro (1 Month)",
        "plan_type": "Monthly",
        "duration": "1 Month (30 Days)",
        "seats": "1 User (Multi-Device)",
        "price_pkr": 950,
        "price_usd": 3.5,
        "features": [
          "Auto captions with bilingual word-level sync",
          "4K 60fps optical flow ultra-smooth rendering",
          "Smart AI body cutout & green screen remover",
          "100GB CapCut cloud space for multi-device sync"
        ],
        "limits": "PC, Mac, Android, and iOS cross-sync supported",
        "badge": "Top for Creators",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-CAPCUT-12M",
        "name": "CapCut Pro Annual (12 Months)",
        "plan_type": "Annual",
        "duration": "12 Months (365 Days)",
        "seats": "1 User (Multi-Device)",
        "price_pkr": 5900,
        "price_usd": 21,
        "features": [
          "Full 12 months uninterrupted Pro access",
          "Unlimited 4K exports & premium transitions",
          "100GB cloud project backup",
          "30-day replacement warranty support"
        ],
        "limits": "Non-transferable annual license",
        "badge": "Save 48%",
        "availability": "InStock"
      }
    ]
  },
  "midjourney": {
    "slug": "midjourney",
    "name": "Midjourney v6.1",
    "brand": "Midjourney",
    "vendor": "Midjourney Research Lab",
    "cat": "Design & Creative",
    "icon": "assets/product-logos/midjourney.svg",
    "desc": "Leading photorealistic AI image generator featuring coherent text rendering, nuanced human textures, and web canvas inpainting.",
    "url": "tools/midjourney.html",
    "starting_price_pkr": 2800,
    "starting_price_usd": 10,
    "plans": [
      {
        "plan_id": "PLAN-MIDJ-BASIC-1M",
        "name": "Basic Plan (1 Month)",
        "plan_type": "Basic",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 2900,
        "price_usd": 10.35,
        "features": [
          "200 Fast GPU minutes (~200 images)",
          "General commercial usage terms",
          "Access to member web gallery",
          "Direct messaging bot access"
        ],
        "limits": "No Relax mode generation",
        "badge": "Starter",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-MIDJ-STD-1M",
        "name": "Standard Plan (1 Month)",
        "plan_type": "Standard",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 2800,
        "price_usd": 9.99,
        "features": [
          "15 Fast GPU hours (~1,000 images)",
          "Unlimited Relax GPU mode generation",
          "General commercial terms",
          "Web gallery & inpainting editor"
        ],
        "limits": "Unlimited Relax mode subject to dynamic queue",
        "badge": "Most Popular",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-MIDJ-PRO-1M",
        "name": "Pro Plan (1 Month)",
        "plan_type": "Pro",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 5600,
        "price_usd": 20,
        "features": [
          "30 Fast GPU hours (~2,000 images)",
          "Stealth mode (keep generations private)",
          "Unlimited Relax GPU mode",
          "12 concurrent Fast jobs"
        ],
        "limits": "Professional privacy tier",
        "badge": "Agency Grade",
        "availability": "InStock"
      }
    ]
  },
  "adobe-creative-cloud": {
    "slug": "adobe-creative-cloud",
    "name": "Adobe Creative Cloud",
    "brand": "Adobe",
    "vendor": "Adobe Creative Cloud Platform",
    "cat": "Design & Creative",
    "icon": "assets/product-logos/adobe-creative-cloud.svg",
    "desc": "Complete suite of 20+ desktop and mobile creative apps including Photoshop, Illustrator, Premiere Pro, and After Effects with Firefly generative credits.",
    "url": "tools/adobe-creative-cloud.html",
    "starting_price_pkr": 1400,
    "starting_price_usd": 5.5,
    "plans": [
      {
        "plan_id": "PLAN-ADOBE-CC-1M",
        "name": "All Apps (1 Month)",
        "plan_type": "Monthly",
        "duration": "1 Month (30 Days)",
        "seats": "1 User (2 Devices Active)",
        "price_pkr": 1400,
        "price_usd": 5.5,
        "features": [
          "Access to 20+ desktop & mobile creative apps",
          "Adobe Firefly AI generative credits",
          "100GB Adobe cloud storage",
          "Adobe Fonts library with 20,000+ typefaces"
        ],
        "limits": "Active on up to 2 devices concurrently",
        "badge": "Industry Standard",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-ADOBE-CC-12M",
        "name": "All Apps Annual (12 Months)",
        "plan_type": "Annual",
        "duration": "12 Months (365 Days)",
        "seats": "1 User (2 Devices Active)",
        "price_pkr": 14000,
        "price_usd": 50,
        "features": [
          "Full 12 months access to entire Creative Cloud suite",
          "Monthly Firefly AI credit renewals",
          "100GB cloud asset synchronization",
          "30-day replacement warranty support"
        ],
        "limits": "Annual license with uninterrupted activation",
        "badge": "Agency Value",
        "availability": "InStock"
      }
    ]
  },
  "nordvpn": {
    "slug": "nordvpn",
    "name": "NordVPN Standard",
    "brand": "Nord Security",
    "vendor": "Nord Security Systems",
    "cat": "VPN & Privacy",
    "icon": "assets/product-logos/nordvpn.svg",
    "desc": "High-speed encrypted virtual private network with 6,000+ servers in 111 countries, Threat Protection malware blocking, and zero-logs security.",
    "url": "tools/nordvpn.html",
    "starting_price_pkr": 850,
    "starting_price_usd": 3,
    "plans": [
      {
        "plan_id": "PLAN-NORD-1M",
        "name": "Standard (1 Month)",
        "plan_type": "Monthly",
        "duration": "1 Month (30 Days)",
        "seats": "Up to 10 Simultaneous Devices",
        "price_pkr": 850,
        "price_usd": 3,
        "features": [
          "Ultra-fast NordLynx protocol with zero logs",
          "Access to 6,400+ servers in 111 countries",
          "Double VPN & Onion Over VPN routing",
          "Threat Protection malware & ad blocking"
        ],
        "limits": "Independent audited no-logs policy",
        "badge": "Top Privacy",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-NORD-12M",
        "name": "Complete Annual (12 Months)",
        "plan_type": "Annual",
        "duration": "12 Months (365 Days)",
        "seats": "Up to 10 Simultaneous Devices",
        "price_pkr": 5400,
        "price_usd": 19.5,
        "features": [
          "Full 365 days secure high-speed browsing",
          "Includes 1TB encrypted cloud storage",
          "Cross-platform apps (Windows, Mac, iOS, Android)",
          "30-day replacement warranty support"
        ],
        "limits": "Long-term privacy protection",
        "badge": "Save 47%",
        "availability": "InStock"
      }
    ]
  },
  "surfshark-vpn": {
    "slug": "surfshark-vpn",
    "name": "Surfshark VPN",
    "brand": "Surfshark",
    "vendor": "Surfshark Cyber Security",
    "cat": "VPN & Privacy",
    "icon": "assets/product-logos/surfshark-vpn.svg",
    "desc": "Fast virtual private network supporting unlimited simultaneous device connections, CleanWeb ad blocking, and 3,200+ global RAM-only servers.",
    "url": "tools/surfshark-vpn.html",
    "starting_price_pkr": 800,
    "starting_price_usd": 3,
    "plans": [
      {
        "plan_id": "PLAN-SURF-1M",
        "name": "Starter (1 Month)",
        "plan_type": "Monthly",
        "duration": "1 Month (30 Days)",
        "seats": "Unlimited Simultaneous Devices",
        "price_pkr": 800,
        "price_usd": 3,
        "features": [
          "Connect unlimited devices on 1 subscription",
          "CleanWeb 2.0 pop-up and malware blocker",
          "3,200+ servers across 100 countries",
          "Bypasser split tunneling for banking apps"
        ],
        "limits": "Unlimited devices subject to fair usage",
        "badge": "Unlimited Devices",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-SURF-12M",
        "name": "One Plus (12 Months)",
        "plan_type": "Annual",
        "duration": "12 Months (365 Days)",
        "seats": "Unlimited Simultaneous Devices",
        "price_pkr": 4800,
        "price_usd": 17.5,
        "features": [
          "Full 12 months unlimited VPN protection",
          "Includes Surfshark Antivirus & Alert monitoring",
          "Private search engine with zero logs",
          "30-day replacement warranty support"
        ],
        "limits": "Annual family cyber protection",
        "badge": "Best Value VPN",
        "availability": "InStock"
      }
    ]
  },
  "cursor-pro": {
    "slug": "cursor-pro",
    "name": "Cursor Pro",
    "brand": "Anysphere (Cursor)",
    "vendor": "Anysphere AI Lab",
    "cat": "AI Coding & Dev",
    "icon": "assets/product-logos/cursor-pro.svg",
    "desc": "AI-first code editor with multi-file Composer, predictive Cursor Tab autocompletion, codebase indexing, and frontier LLM integration.",
    "url": "tools/cursor-pro.html",
    "starting_price_pkr": 3800,
    "starting_price_usd": 13.5,
    "plans": [
      {
        "plan_id": "PLAN-CURSOR-1M",
        "name": "Cursor Pro (1 Month)",
        "plan_type": "Monthly",
        "duration": "1 Month (30 Days)",
        "seats": "1 Developer Account",
        "price_pkr": 3800,
        "price_usd": 13.5,
        "features": [
          "500 Fast Premium requests / month (Claude 3.5 Sonnet & GPT-5/4o)",
          "Unlimited Slow requests after fast quota",
          "Multi-file Composer codebase refactoring",
          "Smart line and multi-line code auto-complete"
        ],
        "limits": "Individual developer seat",
        "badge": "Developer Choice",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-CURSOR-ANN-12M",
        "name": "Cursor Pro Annual (12 Months)",
        "plan_type": "Annual",
        "duration": "12 Months (1 Year)",
        "seats": "1 User",
        "price_pkr": 39000,
        "price_usd": 139.29,
        "features": [
          "12-month Cursor / Grok Build entitlement",
          "Agentic multi-file edits & tab completions"
        ],
        "limits": "Subject to upstream transition & entitlement verification",
        "badge": "Annual",
        "availability": "InStock"
      }
    ]
  },
  "perplexity-pro": {
    "slug": "perplexity-pro",
    "name": "Perplexity Pro",
    "brand": "Perplexity AI",
    "vendor": "Perplexity AI Systems",
    "cat": "AI Assistant & LLM",
    "icon": "assets/product-logos/perplexity-pro.svg",
    "desc": "Conversational answer engine with multi-model switching, unlimited Pro searches, deep document analysis, and verifiable inline citations.",
    "url": "tools/perplexity-pro.html",
    "starting_price_pkr": 2200,
    "starting_price_usd": 8,
    "plans": [
      {
        "plan_id": "PLAN-PERP-1M",
        "name": "Perplexity Pro (1 Month)",
        "plan_type": "Monthly",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 2200,
        "price_usd": 8,
        "features": [
          "600+ Pro Searches / day with multi-step reasoning",
          "Model switcher: Claude 3.5 Sonnet, GPT-5/4o, Sonar Large",
          "Unlimited file and PDF research uploads",
          "Includes $5/month API credits"
        ],
        "limits": "Personal search account",
        "badge": "Research Gold",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-PERP-12M",
        "name": "Perplexity Pro Annual (12 Months)",
        "plan_type": "Annual",
        "duration": "12 Months (365 Days)",
        "seats": "1 User",
        "price_pkr": 16500,
        "price_usd": 59,
        "features": [
          "Full 12 months uninterrupted Pro research",
          "All premium AI models unlocked",
          "Priority processing & zero search queue",
          "30-day replacement warranty support"
        ],
        "limits": "Annual subscription",
        "badge": "Save 37%",
        "availability": "InStock"
      }
    ]
  },
  "elevenlabs-creator": {
    "slug": "elevenlabs-creator",
    "name": "ElevenLabs Creator",
    "brand": "ElevenLabs",
    "vendor": "ElevenLabs Voice AI",
    "cat": "AI Video & Audio",
    "icon": "assets/product-logos/elevenlabs-creator.svg",
    "desc": "Studio-grade AI voice synthesis, professional voice cloning, Dubbing Studio, and 100,000 monthly characters for content creators.",
    "url": "tools/elevenlabs-creator.html",
    "starting_price_pkr": 2800,
    "starting_price_usd": 10,
    "plans": [
      {
        "plan_id": "PLAN-11LABS-CREATOR-1M",
        "name": "Creator Plan (1 Month)",
        "plan_type": "Creator",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 2800,
        "price_usd": 10,
        "features": [
          "100,000 characters per month (~2 hours of audio)",
          "Create up to 30 custom instant voice clones",
          "Commercial rights for YouTube & podcasts",
          "192kbps ultra-high quality audio export"
        ],
        "limits": "Unused characters do not roll over to next month",
        "badge": "Top Audio AI",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-11LABS-PRO-1M",
        "name": "Pro Plan (1 Month)",
        "plan_type": "Pro",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 6500,
        "price_usd": 23.5,
        "features": [
          "500,000 characters per month (~10 hours of audio)",
          "Professional Voice Cloning (PVC) enabled",
          "160 custom voices & priority rendering",
          "Commercial rights across all broadcast media"
        ],
        "limits": "Professional voice tier",
        "badge": "Studio Pro",
        "availability": "InStock"
      }
    ]
  },
  "deepseek-pro": {
    "slug": "deepseek-pro",
    "name": "DeepSeek Platform",
    "brand": "DeepSeek",
    "vendor": "DeepSeek AI Research",
    "cat": "AI Coding & Dev",
    "icon": "assets/product-logos/deepseek-pro.svg",
    "desc": "Cost-effective open-weights reasoning and high-throughput chat platform powered by DeepSeek-R1 and V3 architecture for developers.",
    "url": "tools/deepseek-pro.html",
    "starting_price_pkr": 1100,
    "starting_price_usd": 4,
    "plans": [
      {
        "plan_id": "PLAN-DEEPSEEK-1M",
        "name": "R1 / V3 Pro Tier (1 Month)",
        "plan_type": "Monthly",
        "duration": "1 Month (30 Days)",
        "seats": "1 User Account",
        "price_pkr": 1100,
        "price_usd": 4,
        "features": [
          "Full access to DeepSeek-R1 reasoning model",
          "DeepSeek-V3 MoE 671B architecture",
          "Zero queue delays during peak traffic",
          "High context coding and math capabilities"
        ],
        "limits": "Direct orders paused (inquiry-only; DeepSeek has no consumer monthly Pro tier)",
        "badge": "Orders On Hold",
        "availability": "OutOfStock"
      }
    ]
  },
  "netflix-premium": {
    "slug": "netflix-premium",
    "name": "Netflix Premium",
    "brand": "Netflix",
    "vendor": "Netflix Entertainment",
    "cat": "Premium Streaming",
    "icon": "assets/product-logos/netflix-premium.svg",
    "desc": "4K Ultra HD streaming, HDR visual fidelity, Spatial Audio, and downloads across 6 household devices simultaneously.",
    "url": "tools/netflix-premium.html",
    "starting_price_pkr": 1100,
    "starting_price_usd": 4,
    "plans": [
      {
        "plan_id": "PLAN-NETFLIX-1P-1M",
        "name": "1 Profile 4K UHD (1 Month)",
        "plan_type": "Single Profile",
        "duration": "1 Month (30 Days)",
        "seats": "1 User Profile with PIN",
        "price_pkr": 1100,
        "price_usd": 4,
        "features": [
          "4K Ultra HD + HDR video playback",
          "Personal PIN-locked profile & private watch history",
          "Dolby Atmos immersive spatial audio",
          "Works on Smart TV, Phone, Laptop, and Tablet"
        ],
        "limits": "1 screen active at any time on your dedicated profile",
        "badge": "Most Popular",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-NETFLIX-FULL-1M",
        "name": "Full Account 4K UHD (1 Month)",
        "plan_type": "Full Account",
        "duration": "1 Month (30 Days)",
        "seats": "Full 5 Profiles Account",
        "price_pkr": 2400,
        "price_usd": 8.6,
        "features": [
          "Complete private account with full 5 profiles",
          "4 concurrent 4K UHD screens simultaneously",
          "Download on up to 6 supported devices",
          "Spatial audio on all compatible systems"
        ],
        "limits": "Private household account activation",
        "badge": "Full Household",
        "availability": "InStock"
      }
    ]
  },
  "suno-ai": {
    "slug": "suno-ai",
    "name": "Suno AI Music",
    "brand": "Suno AI",
    "vendor": "Suno AI Audio Systems",
    "cat": "AI Video & Audio",
    "icon": "assets/product-logos/suno-ai.svg",
    "desc": "Generative AI music studio creating full 2-minute vocal and instrumental songs across any genre with commercial ownership rights.",
    "url": "tools/suno-ai.html",
    "starting_price_pkr": 2600,
    "starting_price_usd": 9.5,
    "plans": [
      {
        "plan_id": "PLAN-SUNO-PRO-1M",
        "name": "Pro Plan (1 Month)",
        "plan_type": "Pro",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 2600,
        "price_usd": 9.5,
        "features": [
          "2,500 credits / month (~500 songs)",
          "General commercial terms for streaming monetization",
          "Priority generation queue & audio stem separation",
          "Upload audio clips to extend songs"
        ],
        "limits": "Commercial terms apply while subscribed",
        "badge": "Musician Choice",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-SUNO-PREM-1M",
        "name": "Premier Plan (1 Month)",
        "plan_type": "Premier",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 6800,
        "price_usd": 24.29,
        "features": [
          "10,000 monthly credits (~2,000 songs)",
          "Commercial music ownership & priority queue"
        ],
        "limits": "Monthly credit allowance applies",
        "badge": "Premier",
        "availability": "InStock"
      }
    ]
  },
  "runway-gen3": {
    "slug": "runway-gen3",
    "name": "Runway AI Video",
    "brand": "Runway",
    "vendor": "Runway AI Motion Engine",
    "cat": "AI Video & Audio",
    "icon": "assets/product-logos/runway-gen3.svg",
    "desc": "Frontier generative video suite (Gen-4.5, Gen-4 Turbo, Act-Two) with 625–9,500 monthly credits, camera control, and 4K upscaling.",
    "url": "tools/runway-gen3.html",
    "starting_price_pkr": 1800,
    "starting_price_usd": 6.5,
    "plans": [
      {
        "plan_id": "PLAN-RUNWAY-STD-1M",
        "name": "Standard (1 Month)",
        "plan_type": "Standard",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 1800,
        "price_usd": 6.5,
        "features": [
          "625 monthly credits (~52s Gen-4.5 at 12 cr/s or ~125s Gen-4 Turbo/Act-Two at 5 cr/s)",
          "Gen-4.5 (720p native) & 4K upscaling with watermark removal",
          "20 GB storage (single-user plan; no monthly credit rollover)",
          "30-day replacement warranty; dedicated vs. shared credit pool confirmed upfront on WhatsApp"
        ],
        "limits": "Standard generation queue; no credit rollover",
        "badge": "Video Filmmaker",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-RUNWAY-UNLTD-1M",
        "name": "Unlimited / Pro-Tier (1 Month — Held Pending Verification)",
        "plan_type": "Held",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 4900,
        "price_usd": 17.5,
        "features": [
          "On Hold: Runway began migrating legacy Unlimited plans to Max ($95/mo, 9,500 credits) on Dec 1, 2026",
          "Exact tier (transitional Unlimited vs. Pro 2,250 credits vs. Max) requires live verification",
          "Checkout temporarily disabled until fulfillment & dedicated credit pool are verified"
        ],
        "limits": "Temporarily held pending entitlement verification",
        "badge": "Held / Verify",
        "availability": "OutOfStock"
      }
    ]
  },
  "semrush-guru": {
    "slug": "semrush-guru",
    "name": "Semrush Guru",
    "brand": "Semrush",
    "vendor": "Semrush Marketing Platform",
    "cat": "Productivity & SEO",
    "icon": "assets/product-logos/semrush-guru.svg",
    "desc": "SEO & digital intelligence suite (Pro, Guru, Semrush One) with keyword research, site audits, backlinks, and Content Studio.",
    "url": "tools/semrush-guru.html",
    "starting_price_pkr": 1900,
    "starting_price_usd": 7,
    "plans": [
      {
        "plan_id": "PLAN-SEMRUSH-PRO-1M",
        "name": "Pro Tier (1 Month)",
        "plan_type": "Pro",
        "duration": "1 Month (30 Days)",
        "seats": "1 Authorized Seat (Account Mode Confirmed Upfront)",
        "price_pkr": 1900,
        "price_usd": 7,
        "features": [
          "5 projects & 500 keywords tracked daily",
          "Domain & keyword analytics with 10,000 results per report",
          "Site Audit crawler (100,000 pages/month) & On-Page SEO Checker",
          "AI Visibility ($99/mo), Trends & API units not included; 30-day replacement warranty"
        ],
        "limits": "Single-user official tier; account mode & daily query limits confirmed upfront",
        "badge": "Freelancer Pick",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-SEMRUSH-GURU-1M",
        "name": "Guru Platform (1 Month)",
        "plan_type": "Guru",
        "duration": "1 Month (30 Days)",
        "seats": "1 Authorized Seat (Account Mode Confirmed Upfront)",
        "price_pkr": 2500,
        "price_usd": 9,
        "features": [
          "15 projects & 1,500 keywords tracked daily",
          "Historical keyword & backlink data (coverage varies by database)",
          "Content Studio & 300,000 monthly crawl pages (JS rendering)",
          "Looker Studio integration; white-label Pro Reports & AI Visibility ($99/mo) sold separately"
        ],
        "limits": "Account mode, allocated project/query limits & 30-day warranty confirmed upfront",
        "badge": "SEO Agency Standard",
        "availability": "InStock"
      }
    ]
  },
  "notion-business": {
    "slug": "notion-business",
    "name": "Notion Plus AI",
    "brand": "Notion",
    "vendor": "Notion Systems Inc.",
    "cat": "Productivity & SEO",
    "icon": "assets/product-logos/notion-business.svg",
    "desc": "Connected collaborative workspace combining docs, project wikis, relational databases, and enterprise-wide Notion AI semantic Q&A.",
    "url": "tools/notion-business.html",
    "starting_price_pkr": 1400,
    "starting_price_usd": 5,
    "plans": [
      {
        "plan_id": "PLAN-NOTION-BIZ-1M",
        "name": "Business & AI (1 Month)",
        "plan_type": "Business",
        "duration": "1 Month (30 Days)",
        "seats": "1 User Workspace",
        "price_pkr": 1400,
        "price_usd": 5,
        "features": [
          "Unlimited Notion AI prompts, autofill & summaries",
          "Unlimited page history & team collaborative spaces",
          "Advanced database formulas, relations & rollups",
          "Private team spaces & permission management"
        ],
        "limits": "Workspace user account",
        "badge": "Productivity Hub",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-NOTION-ANN-12M",
        "name": "Business & AI Annual (12 Months)",
        "plan_type": "Annual",
        "duration": "12 Months (1 Year)",
        "seats": "1 Member",
        "price_pkr": 13500,
        "price_usd": 48.21,
        "features": [
          "12-month Notion Business workspace + Notion AI",
          "Unlimited teamspaces, SAML SSO & 90-day page history"
        ],
        "limits": "1 seat per annual allocation",
        "badge": "Annual",
        "availability": "InStock"
      }
    ]
  },
  "grammarly-pro": {
    "slug": "grammarly-pro",
    "name": "Grammarly Premium",
    "brand": "Grammarly",
    "vendor": "Grammarly Inc.",
    "cat": "Productivity & SEO",
    "icon": "assets/product-logos/grammarly-pro.svg",
    "desc": "Comprehensive writing assistant with real-time tone adjustments, full-sentence rewrites, vocabulary enhancements, and plagiarism checking.",
    "url": "tools/grammarly-pro.html",
    "starting_price_pkr": 750,
    "starting_price_usd": 2.8,
    "plans": [
      {
        "plan_id": "PLAN-GRAMMARLY-1M",
        "name": "Premium (1 Month)",
        "plan_type": "Monthly",
        "duration": "1 Month (30 Days)",
        "seats": "1 User (Multi-Device)",
        "price_pkr": 750,
        "price_usd": 2.8,
        "features": [
          "Full sentence rewrites for clarity & conciseness",
          "Tone adjustments for professional emails & papers",
          "Built-in plagiarism detector across billions of pages",
          "Browser extension, Desktop app & Word plugin"
        ],
        "limits": "Personal user activation",
        "badge": "Essential for Writers",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-GRAMMARLY-12M",
        "name": "Premium Annual (12 Months)",
        "plan_type": "Annual",
        "duration": "12 Months (365 Days)",
        "seats": "1 User (Multi-Device)",
        "price_pkr": 4500,
        "price_usd": 16,
        "features": [
          "Full 365 days of uninterrupted Grammarly Premium",
          "Unlimited AI text suggestions & rewrites",
          "Complete browser, mobile & office app sync",
          "30-day replacement warranty support"
        ],
        "limits": "Annual license",
        "badge": "Save 50%",
        "availability": "InStock"
      }
    ]
  },
  "quillbot-premium": {
    "slug": "quillbot-premium",
    "name": "QuillBot Premium",
    "brand": "QuillBot (Learneo)",
    "vendor": "Learneo QuillBot Suite",
    "cat": "Productivity & SEO",
    "icon": "assets/product-logos/quillbot-premium.svg",
    "desc": "AI writing enhancement tool with unlimited paraphrasing modes, custom vocabulary sliders, citation generator, and academic tone adjustment.",
    "url": "tools/quillbot-premium.html",
    "starting_price_pkr": 1600,
    "starting_price_usd": 5.8,
    "plans": [
      {
        "plan_id": "PLAN-QUILL-1M",
        "name": "Premium Suite (1 Month)",
        "plan_type": "Monthly",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 1600,
        "price_usd": 5.8,
        "features": [
          "Unlimited words in Paraphraser",
          "All 8 paraphrasing modes (Creative, Academic, Formal, etc.)",
          "Plagiarism checker (20 pages/month)",
          "Full Freeze Words control & tone detector"
        ],
        "limits": "Single user account",
        "badge": "Academic Favorite",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-QUILL-12M",
        "name": "Premium Suite Annual (12 Months)",
        "plan_type": "Annual",
        "duration": "12 Months (365 Days)",
        "seats": "1 User",
        "price_pkr": 4200,
        "price_usd": 15,
        "features": [
          "Full 12 months uninterrupted paraphrasing & grammar",
          "Annual Plagiarism Checker scanning credits",
          "Chrome, Word, and Edge extensions included",
          "30-day replacement warranty support"
        ],
        "limits": "Annual subscription",
        "badge": "Save 78%",
        "availability": "InStock"
      }
    ]
  },
  "github-copilot": {
    "slug": "github-copilot",
    "name": "GitHub Copilot",
    "brand": "GitHub / Microsoft",
    "vendor": "GitHub Inc.",
    "cat": "AI Coding & Dev",
    "icon": "assets/product-logos/github-copilot.svg",
    "desc": "AI pair programmer embedded in VS Code, Visual Studio, and JetBrains with multi-model model selection and pull request assistance.",
    "url": "tools/github-copilot.html",
    "starting_price_pkr": 1500,
    "starting_price_usd": 5.5,
    "plans": [
      {
        "plan_id": "PLAN-COPILOT-1M",
        "name": "Copilot Individual (1 Month)",
        "plan_type": "Individual",
        "duration": "1 Month (30 Days)",
        "seats": "1 Developer Account",
        "price_pkr": 1500,
        "price_usd": 5.5,
        "features": [
          "Real-time whole line & function autocompletions",
          "Copilot Chat in VS Code and JetBrains IDEs",
          "CLI command generator & code explanations",
          "Public code filter to avoid copyright matches"
        ],
        "limits": "Personal GitHub account linkage",
        "badge": "Coder Essential",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-COPILOT-BIZ-1M",
        "name": "Copilot Business (1 Month)",
        "plan_type": "Business",
        "duration": "1 Month (30 Days)",
        "seats": "1 Business Seat",
        "price_pkr": 3200,
        "price_usd": 11.43,
        "features": [
          "1,900 monthly AI Credits + unlimited paid completions",
          "Organization IP indemnity & policy controls"
        ],
        "limits": "1 seat per monthly allocation",
        "badge": "Business",
        "availability": "InStock"
      }
    ]
  },
  "figma-pro": {
    "slug": "figma-pro",
    "name": "Figma Professional",
    "brand": "Figma",
    "vendor": "Figma Design Systems",
    "cat": "Design & Creative",
    "icon": "assets/product-logos/figma-pro.svg",
    "desc": "Industry-standard collaborative interface design tool with unlimited version history, team design libraries, and Dev Mode handoff.",
    "url": "tools/figma-pro.html",
    "starting_price_pkr": 1800,
    "starting_price_usd": 6.5,
    "plans": [
      {
        "plan_id": "PLAN-FIGMA-1M",
        "name": "Professional (1 Month)",
        "plan_type": "Professional",
        "duration": "1 Month (30 Days)",
        "seats": "1 Editor Seat",
        "price_pkr": 1800,
        "price_usd": 6.5,
        "features": [
          "Unlimited Figma files & version history",
          "Shared team component libraries & Design Systems",
          "Advanced Dev Mode for CSS/Swift/Kotlin inspect",
          "Private project spaces & prototype sharing"
        ],
        "limits": "Professional editor seat",
        "badge": "UI/UX Standard",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-FIGMA-ANN-12M",
        "name": "Professional Annual (12 Months)",
        "plan_type": "Annual",
        "duration": "12 Months (1 Year)",
        "seats": "1 Editor Seat",
        "price_pkr": 17500,
        "price_usd": 62.5,
        "features": [
          "12-month Figma Professional workspace",
          "Unlimited files, Dev Mode & team libraries"
        ],
        "limits": "1 editor seat per annual license",
        "badge": "Annual",
        "availability": "InStock"
      }
    ]
  },
  "envato-elements": {
    "slug": "envato-elements",
    "name": "Envato Elements",
    "brand": "Envato",
    "vendor": "Envato Pty Ltd.",
    "cat": "Design & Creative",
    "icon": "assets/product-logos/envato-elements.svg",
    "desc": "Unlimited digital asset downloads including video templates, graphic mockups, sound effects, presentation decks, and WordPress themes.",
    "url": "tools/envato-elements.html",
    "starting_price_pkr": 2600,
    "starting_price_usd": 9.5,
    "plans": [
      {
        "plan_id": "PLAN-ENVATO-1M",
        "name": "Individual (1 Month Unlimited)",
        "plan_type": "Monthly",
        "duration": "1 Month (30 Days)",
        "seats": "1 User (Unlimited Downloads)",
        "price_pkr": 2600,
        "price_usd": 9.5,
        "features": [
          "Unlimited downloads of 15M+ creative assets",
          "After Effects & Premiere Pro video templates",
          "Royalty-free commercial music & sound FX",
          "3D assets, fonts, graphics & WordPress themes"
        ],
        "limits": "Lifetime commercial license for downloaded items",
        "badge": "Unlimited Assets",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-ENVATO-ANN-12M",
        "name": "Individual Annual (12 Months)",
        "plan_type": "Annual",
        "duration": "12 Months (1 Year)",
        "seats": "1 User",
        "price_pkr": 24000,
        "price_usd": 85.71,
        "features": [
          "12-month Envato Elements asset downloads",
          "Commercial license for templates, video & audio"
        ],
        "limits": "Fair-use download policy applies",
        "badge": "Best Value",
        "availability": "InStock"
      }
    ]
  },
  "freepik-premium": {
    "slug": "freepik-premium",
    "name": "Freepik Premium",
    "brand": "Freepik Company",
    "vendor": "Freepik Company",
    "cat": "Design & Creative",
    "icon": "assets/product-logos/freepik-premium.svg",
    "desc": "High-resolution vector graphics, editable PSD templates, stock photography, and Freepik Pikaso real-time AI image generation.",
    "url": "tools/freepik-premium.html",
    "starting_price_pkr": 1800,
    "starting_price_usd": 6.5,
    "plans": [
      {
        "plan_id": "PLAN-FREEPIK-1M",
        "name": "Premium (1 Month)",
        "plan_type": "Monthly",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 1800,
        "price_usd": 6.5,
        "features": [
          "100 daily downloads of Premium vectors, PSDs & photos",
          "Zero attribution required with full commercial rights",
          "Freepik Pikaso real-time AI image generator",
          "Ad-free high-speed browsing and downloads"
        ],
        "limits": "100 downloads daily limit per policy",
        "badge": "Designer Favorite",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-FREEPIK-ANN-12M",
        "name": "Premium Annual (12 Months)",
        "plan_type": "Annual",
        "duration": "12 Months (1 Year)",
        "seats": "1 User",
        "price_pkr": 14500,
        "price_usd": 51.79,
        "features": [
          "12-month Freepik Premium stock & AI suite",
          "Commercial license for vectors, PSD & AI images"
        ],
        "limits": "Daily download & AI credit limits apply",
        "badge": "Annual",
        "availability": "InStock"
      }
    ]
  },
  "jetbrains-all": {
    "slug": "jetbrains-all",
    "name": "JetBrains All Products",
    "brand": "JetBrains",
    "vendor": "JetBrains s.r.o.",
    "cat": "AI Coding & Dev",
    "icon": "assets/product-logos/jetbrains-all.svg",
    "desc": "Complete ecosystem of professional developer IDEs including IntelliJ IDEA Ultimate, PyCharm Pro, WebStorm, Rider, and GoLand.",
    "url": "tools/jetbrains-all.html",
    "starting_price_pkr": 2500,
    "starting_price_usd": 9,
    "plans": [
      {
        "plan_id": "PLAN-JETBRAINS-1M",
        "name": "All Products Pack (1 Month)",
        "plan_type": "Monthly",
        "duration": "1 Month (30 Days)",
        "seats": "1 Developer (Multi-Device)",
        "price_pkr": 2500,
        "price_usd": 9,
        "features": [
          "All 16 JetBrains IDEs: IntelliJ, PyCharm, WebStorm, CLion, Rider, GoLand, etc.",
          "Full commercial development rights",
          "JetBrains AI Assistant integration",
          "Cross-platform support on Windows, macOS & Linux"
        ],
        "limits": "Single developer license",
        "badge": "Dev Superpack",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-JETBRAINS-12M",
        "name": "All Products Pack Annual (12 Months)",
        "plan_type": "Annual",
        "duration": "12 Months (365 Days)",
        "seats": "1 Developer (Multi-Device)",
        "price_pkr": 18000,
        "price_usd": 64,
        "features": [
          "Full 365 days access to entire JetBrains product family",
          "Includes all major version upgrades during term",
          "Perpetual fallback license rights eligible",
          "30-day replacement warranty support"
        ],
        "limits": "Annual developer license",
        "badge": "Save 40%",
        "availability": "InStock"
      }
    ]
  },
  "replit-core": {
    "slug": "replit-core",
    "name": "Replit Core",
    "brand": "Replit",
    "vendor": "Replit Cloud Development",
    "cat": "AI Coding & Dev",
    "icon": "assets/product-logos/replit-core.svg",
    "desc": "Cloud collaborative development environment with persistent backend servers, custom domains, PostgreSQL database, and Replit Agent.",
    "url": "tools/replit-core.html",
    "starting_price_pkr": 2800,
    "starting_price_usd": 10,
    "plans": [
      {
        "plan_id": "PLAN-REPLIT-1M",
        "name": "Core Tier (1 Month)",
        "plan_type": "Monthly",
        "duration": "1 Month (30 Days)",
        "seats": "1 Developer Workspace",
        "price_pkr": 2800,
        "price_usd": 10,
        "features": [
          "Unlimited basic Repls & collaborative coding",
          "Replit AI code completion and codebase chat",
          "Fast cloud VMs with 4x memory and 2x vCPU",
          "Persistent background apps and deployments"
        ],
        "limits": "Cloud deployment credits per tier",
        "badge": "Cloud IDE",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-REPLIT-TEAM-1M",
        "name": "Team Collaboration (1 Month)",
        "plan_type": "Team",
        "duration": "1 Month (30 Days)",
        "seats": "Team Seat",
        "price_pkr": 5400,
        "price_usd": 19.29,
        "features": [
          "Replit Agent & shared team deployments",
          "Private team Repls & higher compute quotas"
        ],
        "limits": "Monthly compute credit allowance applies",
        "badge": "Team",
        "availability": "InStock"
      }
    ]
  },
  "linkedin-premium": {
    "slug": "linkedin-premium",
    "name": "LinkedIn Premium",
    "brand": "LinkedIn / Microsoft",
    "vendor": "LinkedIn Corporation",
    "cat": "Productivity & SEO",
    "icon": "assets/product-logos/linkedin-premium.svg",
    "desc": "Professional career enhancement tool with InMail message credits, profile visitor insights, applicant competitive benchmarks, and LinkedIn Learning.",
    "url": "tools/linkedin-premium.html",
    "starting_price_pkr": 1500,
    "starting_price_usd": 5.5,
    "plans": [
      {
        "plan_id": "PLAN-LINKEDIN-1M",
        "name": "Career Plan (1 Month)",
        "plan_type": "Monthly",
        "duration": "1 Month (30 Days)",
        "seats": "1 User Account",
        "price_pkr": 1500,
        "price_usd": 5.5,
        "features": [
          "5 InMail messages per month to reach recruiters directly",
          "See everyone who viewed your profile in the last 365 days",
          "Competitive applicant insights & salary data",
          "Full access to 21,000+ LinkedIn Learning courses"
        ],
        "limits": "Personal LinkedIn profile upgrade",
        "badge": "Career Accelerator",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-LINKEDIN-BIZ-1M",
        "name": "Business Plan (1 Month)",
        "plan_type": "Business",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 2900,
        "price_usd": 10.36,
        "features": [
          "15 monthly InMail credits & AI profile/post insights",
          "Unlimited people browsing & business intelligence"
        ],
        "limits": "1-month activation via verified voucher/link",
        "badge": "Business",
        "availability": "InStock"
      }
    ]
  },
  "gemini-advanced": {
    "slug": "gemini-advanced",
    "name": "Google AI Pro",
    "brand": "Google",
    "vendor": "Google DeepMind Systems",
    "cat": "AI Assistant & LLM",
    "icon": "assets/product-logos/gemini-advanced.svg",
    "desc": "Google's multimodal AI subscription (Gemini Helium, Gemini 4 Neon & Argon) with 1M context, Deep Research, Workspace tools, and Google One cloud storage.",
    "url": "tools/gemini-advanced.html",
    "starting_price_pkr": 1200,
    "starting_price_usd": 4.5,
    "plans": [
      {
        "plan_id": "PLAN-GEMINI-1M",
        "name": "Google AI Pro (1 Month)",
        "plan_type": "Monthly",
        "duration": "1 Month (30 Days)",
        "seats": "1 User Account",
        "price_pkr": 1200,
        "price_usd": 4.5,
        "features": [
          "Gemini Helium & Gemini 4 Neon/Argon with up to 1M token context",
          "Deep Research & Gemini integration in Gmail, Docs & Sheets (subject to account eligibility)",
          "Google One cloud storage & AI credits (edition confirmed upfront on WhatsApp)",
          "30-day replacement warranty; no Google password or OTP ever requested"
        ],
        "limits": "Google account activation; compute limits & 5-hour refresh apply",
        "badge": "1M Context",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-GEMINI-ANN-12M",
        "name": "Google AI Pro (12 Months)",
        "plan_type": "Annual",
        "duration": "12 Months (365 Days)",
        "seats": "1 User Account",
        "price_pkr": 11500,
        "price_usd": 41.5,
        "features": [
          "12-month upfront plan (Rs. 958.33/mo equiv.; 20.14% lower than 12x monthly)",
          "Gemini Helium & Gemini 4 Neon/Argon with up to 1M token context",
          "Google One cloud storage & AI credits (edition confirmed upfront on WhatsApp)",
          "30-day replacement warranty (days 31-365 outside replacement window)"
        ],
        "limits": "Google account activation; 30-day replacement warranty only",
        "badge": "Save 20%",
        "availability": "InStock"
      }
    ]
  },
  "grok-ai": {
    "slug": "grok-ai",
    "name": "xAI Grok",
    "brand": "xAI",
    "vendor": "xAI Corporation",
    "cat": "AI Assistant & LLM",
    "icon": "assets/product-logos/grok-ai.svg",
    "desc": "Real-time AI reasoning assistant with direct access to live X platform telemetry, uncensored analysis, and Aurora image generation.",
    "url": "tools/grok-ai.html",
    "starting_price_pkr": 1100,
    "starting_price_usd": 4,
    "plans": [
      {
        "plan_id": "PLAN-GROK-1M",
        "name": "SuperGrok / Grok 3 (1 Month)",
        "plan_type": "Monthly",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 1100,
        "price_usd": 4,
        "features": [
          "Real-time trending news synthesis from global posts",
          "Uncensored Flux.1 photorealistic image generation",
          "Grok 3 frontier reasoning and code interpretation",
          "X Premium badge & reduced ads on timeline"
        ],
        "limits": "Personal user account",
        "badge": "Real-Time AI",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-GROK-PLUS-1M",
        "name": "Premium Plus Tier (1 Month)",
        "plan_type": "Premium Plus",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 2400,
        "price_usd": 8.57,
        "features": [
          "Expanded Grok reasoning & image generation quota",
          "Priority X Subscription access"
        ],
        "limits": "Subject to xAI / X dynamic rate limits",
        "badge": "Plus",
        "availability": "InStock"
      }
    ]
  },
  "kling-ai": {
    "slug": "kling-ai",
    "name": "Kling AI Pro",
    "brand": "Kuaishou Kling AI",
    "vendor": "Kuaishou Kling AI Lab",
    "cat": "AI Video & Audio",
    "icon": "assets/product-logos/kling-ai.svg",
    "desc": "Next-generation video generation engine rendering 10-second continuous scenes, fluid biological movement, and 1080p/4K HDR video.",
    "url": "tools/kling-ai.html",
    "starting_price_pkr": 700,
    "starting_price_usd": 2.5,
    "plans": [
      {
        "plan_id": "PLAN-KLING-1M",
        "name": "Pro Tier (1 Month)",
        "plan_type": "Pro",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 700,
        "price_usd": 2.5,
        "features": [
          "660 credits / month for 1080p AI video generation",
          "Up to 10-second continuous motion sequences",
          "Motion Brush & camera trajectory controls",
          "No watermark exports in full 1080p"
        ],
        "limits": "Credit pool valid for 30 days",
        "badge": "High Motion",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-KLING-PREM-1M",
        "name": "Premier Tier (1 Month)",
        "plan_type": "Premier",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 1800,
        "price_usd": 6.43,
        "features": [
          "Expanded Kling AI 1080p video credits",
          "Fast-track generation queue & watermark-free export"
        ],
        "limits": "Monthly credit cap applies",
        "badge": "Premier",
        "availability": "InStock"
      }
    ]
  },
  "leonardo-ai": {
    "slug": "leonardo-ai",
    "name": "Leonardo.Ai Apprentice",
    "brand": "Leonardo.Ai / Canva",
    "vendor": "Leonardo Interactive Pty",
    "cat": "Design & Creative",
    "icon": "assets/product-logos/leonardo-ai.svg",
    "desc": "Creative asset generation suite offering custom model training, photorealistic rendering, canvas inpainting, and motion video generation.",
    "url": "tools/leonardo-ai.html",
    "starting_price_pkr": 1300,
    "starting_price_usd": 4.8,
    "plans": [
      {
        "plan_id": "PLAN-LEONARDO-1M",
        "name": "Apprentice Plan (1 Month)",
        "plan_type": "Apprentice",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 1300,
        "price_usd": 4.8,
        "features": [
          "8,500 Fast generation tokens per month",
          "Realtime Canvas sketch-to-image synthesis",
          "Train up to 10 custom fine-tuned AI models",
          "Full commercial usage terms for game & graphic design"
        ],
        "limits": "Tokens refresh monthly",
        "badge": "Game & Concept Art",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-LEONARDO-ART-1M",
        "name": "Artisan Plan (1 Month)",
        "plan_type": "Artisan",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 3200,
        "price_usd": 11.43,
        "features": [
          "25,000 monthly Fast Tokens",
          "Unlimited relaxed generations & private canvas"
        ],
        "limits": "Monthly fast token allowance applies",
        "badge": "Artisan",
        "availability": "InStock"
      }
    ]
  },
  "minimax-ai": {
    "slug": "minimax-ai",
    "name": "Hailuo AI Video",
    "brand": "MiniMax",
    "vendor": "MiniMax Intelligent Lab",
    "cat": "AI Video & Audio",
    "icon": "assets/product-logos/minimax-ai.svg",
    "desc": "Cinematic text-to-video and image-to-video generation with realistic physical dynamics, fluid camera movements, and high character consistency.",
    "url": "tools/minimax-ai.html",
    "starting_price_pkr": 1600,
    "starting_price_usd": 5.8,
    "plans": [
      {
        "plan_id": "PLAN-MINIMAX-1M",
        "name": "Standard Video Tier (1 Month)",
        "plan_type": "Standard",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 1600,
        "price_usd": 5.8,
        "features": [
          "Priority generation queue for Hailuo AI video model",
          "720p and 1080p high dynamic range motion video",
          "Accurate human face and hand kinetic physics",
          "Fast text-to-video & image-to-video generation"
        ],
        "limits": "Personal creator account",
        "badge": "Cinematic AI",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-MINIMAX-PRO-1M",
        "name": "Studio 1080p Tier (1 Month)",
        "plan_type": "Studio",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 3400,
        "price_usd": 12.14,
        "features": [
          "Hailuo / MiniMax 1080p high-motion video credits",
          "Priority queue & commercial usage rights"
        ],
        "limits": "Monthly credit allowance applies",
        "badge": "Studio",
        "availability": "InStock"
      }
    ]
  },
  "udio-ai": {
    "slug": "udio-ai",
    "name": "Udio AI",
    "brand": "Udio AI",
    "vendor": "Uncharted Labs Inc.",
    "cat": "AI Video & Audio",
    "icon": "assets/product-logos/udio-ai.svg",
    "desc": "AI music generation engine (2,400-6,000 monthly credits, inpainting, Udio-hosted sharing). Audio/stem downloads disabled and orders held pending licensing verification.",
    "url": "tools/udio-ai.html",
    "starting_price_pkr": 2800,
    "starting_price_usd": 10,
    "plans": [
      {
        "plan_id": "PLAN-UDIO-1M",
        "name": "Standard Tier (1 Month — Held)",
        "plan_type": "Held",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 2800,
        "price_usd": 10,
        "features": [
          "2,400 monthly credits (~1,200 32s pairs or 600 130s pairs); no rollover",
          "Up to 6 simultaneous song creations & audio uploads",
          "Audio, video & stem downloads disabled (Udio-hosted link sharing only)",
          "Held pending fulfillment & non-commercial transition-terms verification"
        ],
        "limits": "Orders temporarily held; downloads disabled; commercial distribution not cleared",
        "badge": "Held / Verify",
        "availability": "OutOfStock"
      },
      {
        "plan_id": "PLAN-UDIO-PRO-1M",
        "name": "Pro Tier (1 Month — Held)",
        "plan_type": "Held",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 6200,
        "price_usd": 22,
        "features": [
          "6,000 monthly credits (~3,000 32s pairs or 1,500 130s pairs); no rollover",
          "Up to 10 simultaneous song creations & priority queue",
          "Audio, video & stem downloads disabled (Udio-hosted link sharing only)",
          "Held pending fulfillment & non-commercial transition-terms verification"
        ],
        "limits": "Orders temporarily held; downloads disabled; commercial distribution not cleared",
        "badge": "Held / Verify",
        "availability": "OutOfStock"
      }
    ]
  },
  "google-veo": {
    "slug": "google-veo",
    "name": "Google Veo 3.1",
    "brand": "Google DeepMind",
    "vendor": "Google DeepMind Video Lab",
    "cat": "AI Video & Audio",
    "icon": "assets/product-logos/google-veo.svg",
    "desc": "Frontier generative video model creating 4K cinematic scenes with camera motion controls, physics consistency, and synchronized sound design.",
    "url": "tools/google-veo.html",
    "starting_price_pkr": 1900,
    "starting_price_usd": 6.8,
    "plans": [
      {
        "plan_id": "PLAN-VEO-1M",
        "name": "VideoFX Early Access (1 Month)",
        "plan_type": "Early Access",
        "duration": "1 Month (30 Days)",
        "seats": "1 Developer / Creator",
        "price_pkr": 1900,
        "price_usd": 6.8,
        "features": [
          "1080p high-definition cinematic video generations",
          "Understands technical camera directions (timelapse, aerial, pan)",
          "High physical consistency across continuous shots",
          "Direct integration with Google Labs VideoFX suite"
        ],
        "limits": "Google Labs whitelisted access",
        "badge": "Next-Gen Video",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-VEO-STUDIO-1M",
        "name": "Studio Creator Tier (1 Month)",
        "plan_type": "Studio",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 4200,
        "price_usd": 15,
        "features": [
          "Higher Veo 3 / Google Flow video generation credits",
          "1080p cinematic synthesis & audio"
        ],
        "limits": "Monthly AI credit pool applies",
        "badge": "Studio",
        "availability": "InStock"
      }
    ]
  },
  "chatgpt-codex": {
    "slug": "chatgpt-codex",
    "name": "OpenAI Codex",
    "brand": "OpenAI",
    "vendor": "OpenAI Developer Platform",
    "cat": "AI Coding & Dev",
    "icon": "assets/product-logos/chatgpt-codex.svg",
    "desc": "Autonomous agentic coding workspace and Agents API environment supporting parallel coding agents, CLI tools, and multi-file refactoring.",
    "url": "tools/chatgpt-codex.html",
    "starting_price_pkr": 600,
    "starting_price_usd": 2.5,
    "plans": [
      {
        "plan_id": "PLAN-CODEX-DEV-1M",
        "name": "Developer Tier (1 Month)",
        "plan_type": "Developer API",
        "duration": "1 Month (30 Days)",
        "seats": "1 Developer Organization",
        "price_pkr": 600,
        "price_usd": 2.5,
        "features": [
          "Pre-funded OpenAI developer API balance",
          "Access to GPT-5/4o, GPT-4o-mini, and embeddings",
          "Rate limits up to 500 requests per minute",
          "Full developer dashboard access & usage monitoring"
        ],
        "limits": "API token consumption rates apply",
        "badge": "Dev API",
        "availability": "InStock"
      },
      {
        "plan_id": "PLAN-CODEX-SCALE-1M",
        "name": "Scale Enterprise API Tier",
        "plan_type": "Enterprise",
        "duration": "1 Month (30 Days)",
        "seats": "Team / Scale",
        "price_pkr": 1800,
        "price_usd": 6.45,
        "features": [
          "High-throughput Codex CLI & repository automation",
          "Priority queue & multi-repo context"
        ],
        "limits": "Subject to upstream OpenAI Codex usage caps",
        "badge": "Scale",
        "availability": "InStock"
      }
    ]
  },
  "claude-artifacts": {
    "slug": "claude-artifacts",
    "name": "Claude Artifacts",
    "brand": "Anthropic",
    "vendor": "Anthropic AI Systems",
    "cat": "AI Coding & Dev",
    "icon": "assets/product-logos/claude-artifacts.svg",
    "desc": "Dedicated interactive code canvas and UI execution environment built directly into Claude.ai for frontend development and SVG rendering.",
    "url": "tools/claude-artifacts.html",
    "starting_price_pkr": 1200,
    "starting_price_usd": 4.5,
    "plans": [
      {
        "plan_id": "PLAN-ARTIFACTS-1M",
        "name": "Artifacts Suite (1 Month)",
        "plan_type": "Interactive Suite",
        "duration": "1 Month (30 Days)",
        "seats": "1 User",
        "price_pkr": 1200,
        "price_usd": 4.5,
        "features": [
          "Interactive split-screen code and UI renderer",
          "Instant React components, HTML5 games, and SVG graphics",
          "Download and fork generated Artifact code snippets",
          "Claude 3.5 Sonnet reasoning backing every generation"
        ],
        "limits": "Built into Claude (including Free); standalone local SKU held",
        "badge": "Held / Included",
        "availability": "OutOfStock"
      }
    ]
  },
  "heygen-ai": {
    "slug": "heygen-ai",
    "name": "HeyGen Creator",
    "brand": "HeyGen",
    "vendor": "HeyGen Inc.",
    "cat": "Video & Motion AI",
    "icon": "assets/product-logos/heygen-ai.svg",
    "desc": "Hyper-realistic AI video avatars, studio voice cloning, lip-sync translation across 40+ languages, and automated video templates.",
    "url": "tools/heygen-ai.html",
    "starting_price_pkr": 4200,
    "starting_price_usd": 15,
    "plans": [
      {
        "plan_id": "PLAN-HEYGEN-CREATOR-1M",
        "name": "Creator Plan (1 Month)",
        "plan_type": "Creator",
        "duration": "1 Month (30 Days)",
        "seats": "1 User Profile",
        "price_pkr": 4200,
        "price_usd": 15,
        "features": [
          "Fast video generation with 15 monthly credits",
          "Over 100+ realistic public AI avatars",
          "Auto voice clone & multi-language translation",
          "1080p full HD export with commercial license"
        ],
        "limits": "Standard video generation queue; fair use credit limits",
        "badge": "High Demand",
        "availability": "InStock"
      }
    ]
  },
  "gamma-app": {
    "slug": "gamma-app",
    "name": "Gamma Pro",
    "brand": "Gamma",
    "vendor": "Gamma Tech, Inc.",
    "cat": "Coding & Productivity",
    "icon": "assets/product-logos/gamma-app.svg",
    "desc": "Generative AI presentation builder creating polished slide decks, visual documents, and web pages from simple natural language prompts.",
    "url": "tools/gamma-app.html",
    "starting_price_pkr": 1600,
    "starting_price_usd": 5.9,
    "plans": [
      {
        "plan_id": "PLAN-GAMMA-PRO-1M",
        "name": "Pro Plan (1 Month)",
        "plan_type": "Pro",
        "duration": "1 Month (30 Days)",
        "seats": "1 User Account",
        "price_pkr": 1600,
        "price_usd": 5.9,
        "features": [
          "Unlimited AI deck, document, and webpage generation",
          "Advanced AI model access (Claude & GPT-5/4o powered)",
          "Custom branding, font uploads & custom domains",
          "Export to PDF and PPTX without watermark"
        ],
        "limits": "Subject to Gamma fair use generation limits",
        "badge": "Popular",
        "availability": "InStock"
      }
    ]
  },
  "n8n-automation": {
    "slug": "n8n-automation",
    "name": "n8n Cloud Starter",
    "brand": "n8n",
    "vendor": "n8n GmbH",
    "cat": "Coding & Automation",
    "icon": "assets/product-logos/n8n-automation.svg",
    "desc": "Fair-code workflow automation platform with multi-agent orchestration, 400+ API integrations, and visual workflow building.",
    "url": "tools/n8n-automation.html",
    "starting_price_pkr": 6500,
    "starting_price_usd": 23.5,
    "plans": [
      {
        "plan_id": "PLAN-N8N-START-1Y",
        "name": "Starter Plan (1 Year)",
        "plan_type": "Starter Annual",
        "duration": "12 Months (365 Days)",
        "seats": "1 Workspace",
        "price_pkr": 6500,
        "price_usd": 23.5,
        "features": [
          "Up to 2,500 workflow executions per month",
          "Over 400+ native app and AI node integrations",
          "Built-in LangChain and custom webhook triggers",
          "Full 30-day replacement warranty"
        ],
        "limits": "Cloud starter instance quota; single environment",
        "badge": "Enterprise Automation",
        "availability": "InStock"
      }
    ]
  },
  "vidiq-boost": {
    "slug": "vidiq-boost",
    "name": "vidIQ Boost",
    "brand": "vidIQ",
    "vendor": "vidIQ Inc.",
    "cat": "Video & Motion AI",
    "icon": "assets/product-logos/vidiq-boost.svg",
    "desc": "YouTube channel growth toolkit with 2,000 monthly AI credits (Boost), 50 Daily Ideas, and vidIQ MCP. Held pending customer-owned OAuth & authorization verification.",
    "url": "tools/vidiq-boost.html",
    "starting_price_pkr": 2100,
    "starting_price_usd": 7.5,
    "plans": [
      {
        "plan_id": "PLAN-VIDIQ-BOOST-1M",
        "name": "Boost Plan (1 Month — Held)",
        "plan_type": "Held",
        "duration": "1 Month (30 Days)",
        "seats": "1 Customer-Owned Account (No Shared Channel Connection)",
        "price_pkr": 2100,
        "price_usd": 7.5,
        "features": [
          "2,000 monthly AI credits (no rollover; pooled across connected channels)",
          "50 personalized Daily Ideas per day + keyword & trend research",
          "vidIQ MCP integration (consumes shared account AI credits)",
          "Held pending written authorization & customer-owned OAuth verification"
        ],
        "limits": "Orders temporarily held; never connect YouTube channels to shared vidIQ logins",
        "badge": "Held / Verify",
        "availability": "OutOfStock"
      }
    ]
  },
  "coursera-plus": {
    "slug": "coursera-plus",
    "name": "Coursera Plus",
    "brand": "Coursera",
    "vendor": "Coursera Inc.",
    "cat": "Coding & Skills",
    "icon": "assets/product-logos/coursera-plus.svg",
    "desc": "Unlimited access to 7,000+ professional certificates, university specializations, and career credentials from Google, IBM, and top institutions.",
    "url": "tools/coursera-plus.html",
    "starting_price_pkr": 2200,
    "starting_price_usd": 8,
    "plans": [
      {
        "plan_id": "PLAN-COURSERA-PLUS-1Y",
        "name": "Coursera Plus (12 Months)",
        "plan_type": "Annual Subscription",
        "duration": "12 Months (365 Days)",
        "seats": "1 Student Profile",
        "price_pkr": 2200,
        "price_usd": 8,
        "features": [
          "Unlimited access to 7,000+ courses and Specializations",
          "Professional Certificates from Google, IBM, Meta & AWS",
          "Shareable certificates for LinkedIn and resume profiles",
          "Hands-on guided projects with cloud dev environments"
        ],
        "limits": "Excludes select degree programs and premium masterclasses",
        "badge": "Best Value",
        "availability": "InStock"
      }
    ]
  },
  "google-ai-ultra": {
    "slug": "google-ai-ultra",
    "name": "Google AI Ultra",
    "brand": "Google",
    "vendor": "Google LLC",
    "cat": "Coding & AI Assistants",
    "icon": "assets/product-logos/google-ai-ultra.svg",
    "desc": "Google's maximum-throughput tier featuring 20x compute caps, Deep Think autonomous reasoning, Antigravity orchestrator, and 30 TB storage.",
    "url": "tools/google-ai-ultra.html",
    "starting_price_pkr": 4500,
    "starting_price_usd": 16.5,
    "plans": [
      {
        "plan_id": "PLAN-GOOG-ULTRA-1M",
        "name": "Google AI Ultra 20X (1 Month)",
        "plan_type": "Ultra 20X",
        "duration": "1 Month (30 Days)",
        "seats": "1 User Account",
        "price_pkr": 4500,
        "price_usd": 16.5,
        "features": [
          "Gemini 1.5 Pro with 2-Million token context window",
          "High-priority generation compute with 20X quota scaling",
          "Deep coding, repo upload, and multimodal audio/video analysis",
          "2TB Google Drive cloud storage bundle included"
        ],
        "limits": "Fair usage policy applies to extreme burst inference",
        "badge": "Pro Powerhouse",
        "availability": "InStock"
      }
    ]
  },
  "lovable-ai": {
    "slug": "lovable-ai",
    "name": "Lovable Pro",
    "brand": "Lovable",
    "vendor": "Lovable Inc.",
    "cat": "Coding & Developer Tools",
    "icon": "assets/product-logos/lovable-ai.svg",
    "desc": "Autonomous full-stack web application builder turning plain English descriptions into production-ready React, Tailwind, and Supabase code.",
    "url": "tools/lovable-ai.html",
    "starting_price_pkr": 1500,
    "starting_price_usd": 5.5,
    "plans": [
      {
        "plan_id": "PLAN-LOVABLE-PRO-1M",
        "name": "Pro Plan (1 Month)",
        "plan_type": "Pro",
        "duration": "1 Month (30 Days)",
        "seats": "1 Developer Account",
        "price_pkr": 1500,
        "price_usd": 5.5,
        "features": [
          "Natural language to production web applications",
          "Direct GitHub synchronization and code export",
          "Integrated Supabase backend and authentication setup",
          "High-speed generation tokens for rapid prototyping"
        ],
        "limits": "Subject to Lovable monthly token allocation",
        "badge": "Trending AI Dev",
        "availability": "InStock"
      }
    ]
  },
  "spotify-premium": {
    "slug": "spotify-premium",
    "name": "Spotify Premium",
    "brand": "Spotify",
    "vendor": "Spotify AB",
    "cat": "Streaming & Entertainment",
    "icon": "assets/product-logos/spotify-premium.svg",
    "desc": "Ad-free music streaming, up to ~320 kbps audio on supported apps, offline downloads (up to 10,000 tracks on 5 devices), and AI DJ in Pakistan.",
    "url": "tools/spotify-premium.html",
    "starting_price_pkr": 850,
    "starting_price_usd": 3.2,
    "plans": [
      {
        "plan_id": "PLAN-SPOTIFY-IND-3M",
        "name": "Individual (3 Months)",
        "plan_type": "Individual Multi-Month",
        "duration": "3 Months (90 Days)",
        "seats": "1 User Profile",
        "price_pkr": 850,
        "price_usd": 3.2,
        "features": [
          "90-day pass (Rs. 283.33/mo equiv. vs Rs. 379/mo regular PK Individual)",
          "Ad-free music & up to ~320 kbps on supported apps (256 kbps AAC on web)",
          "Up to 10,000 offline tracks on each of 5 devices; AI DJ in English",
          "30-day replacement warranty (days 31-90 outside replacement window); no password/OTP requested"
        ],
        "limits": "90-day personal non-commercial pass; account mode & post-warranty terms confirmed upfront on WhatsApp",
        "badge": "Everyday Audio",
        "availability": "InStock"
      }
    ]
  },
  "microsoft-office-365": {
    "slug": "microsoft-office-365",
    "name": "Microsoft 365 Personal",
    "brand": "Microsoft",
    "vendor": "Microsoft Corporation",
    "cat": "Coding & Productivity",
    "icon": "assets/product-logos/microsoft-365.svg",
    "desc": "Premium desktop applications including Word, Excel, PowerPoint, Outlook, and OneNote with 1 TB secure OneDrive cloud storage.",
    "url": "tools/microsoft-office-365.html",
    "starting_price_pkr": 1950,
    "starting_price_usd": 7,
    "plans": [
      {
        "plan_id": "PLAN-M365-FAM-1Y",
        "name": "Family Member (1 Year)",
        "plan_type": "Annual License",
        "duration": "12 Months (365 Days)",
        "seats": "1 User (Up to 5 Devices)",
        "price_pkr": 1950,
        "price_usd": 7,
        "features": [
          "Full desktop Word, Excel, PowerPoint, Outlook & Access",
          "1,000 GB (1 TB) secure OneDrive cloud storage",
          "Install simultaneously on 5 PCs, Macs, tablets & phones",
          "Full 30-day replacement warranty"
        ],
        "limits": "Standard personal OneDrive quota per member seat",
        "badge": "Essential Office",
        "availability": "InStock"
      }
    ]
  },
  "windows-11-pro": {
    "slug": "windows-11-pro",
    "name": "Windows 11 Pro",
    "brand": "Microsoft",
    "vendor": "Microsoft Corporation",
    "cat": "Operating Systems & Software Licenses",
    "icon": "assets/product-logos/windows-11-pro.svg",
    "desc": "Windows 11 Pro perpetual license guide (BitLocker, Hyper-V, Windows Sandbox, Remote Desktop). Local key orders are temporarily held pending license-provenance verification.",
    "url": "tools/windows-11-pro.html",
    "starting_price_pkr": 1850,
    "starting_price_usd": 6.8,
    "plans": [
      {
        "plan_id": "PLAN-WIN11-PRO-RET",
        "name": "Windows 11 Pro Key (1 PC — Held)",
        "plan_type": "Perpetual License (Held)",
        "billing_type": "perpetual",
        "duration": "One-Time License (1 PC)",
        "seats": "1 PC Device",
        "price_pkr": 1850,
        "price_usd": 6.8,
        "features": [
          "BitLocker encryption, Hyper-V virtualization & Windows Sandbox",
          "Remote Desktop Host & Group Policy Management",
          "One-time perpetual license (not a monthly subscription)",
          "Orders held pending supplier provenance & license-channel verification"
        ],
        "limits": "Orders paused pending license provenance; post-warranty revocation risk applies after 30 days",
        "badge": "Held / Verify",
        "availability": "OutOfStock"
      }
    ]
  },
  "prime-video": {
    "slug": "prime-video",
    "name": "Amazon Prime Video",
    "brand": "Amazon",
    "vendor": "Amazon.com Inc.",
    "cat": "Streaming & Entertainment",
    "icon": "assets/product-logos/prime-video.svg",
    "desc": "Unlimited streaming of Amazon Originals, blockbuster movies, and award-winning series in 4K UHD with X-Ray behind-the-scenes data.",
    "url": "tools/prime-video.html",
    "starting_price_pkr": 650,
    "starting_price_usd": 2.4,
    "plans": [
      {
        "plan_id": "PLAN-PRIME-SCREEN-1M",
        "name": "Private Screen (1 Month)",
        "plan_type": "Private Screen",
        "duration": "1 Month (30 Days)",
        "seats": "1 Private Profile Screen",
        "price_pkr": 650,
        "price_usd": 2.4,
        "features": [
          "Full 4K Ultra HD and HDR video streaming",
          "Access to exclusive Amazon Originals and global cinema",
          "Private PIN-protected profile with personal watch history",
          "Full 30-day replacement warranty"
        ],
        "limits": "Single concurrent stream per allocated screen profile",
        "badge": "Budget Stream",
        "availability": "InStock"
      }
    ]
  },
  "tradingview-pro": {
    "slug": "tradingview-pro",
    "name": "TradingView Premium",
    "brand": "TradingView",
    "vendor": "TradingView Inc.",
    "cat": "Financial Charting & Market Analysis",
    "icon": "assets/product-logos/tradingview-pro.svg",
    "desc": "Financial charting platform (Premium Tier) with 8 charts/tab, 25 indicators/chart, 400 price + 400 technical alerts, and second-based intervals. Exchange data feeds billed separately.",
    "url": "tools/tradingview-pro.html",
    "starting_price_pkr": 3200,
    "starting_price_usd": 11.5,
    "plans": [
      {
        "plan_id": "PLAN-TRADINGVIEW-PREM-1M",
        "name": "Premium Tier (1 Month)",
        "plan_type": "Premium",
        "duration": "1 Month (30 Days)",
        "seats": "1 User Account",
        "price_pkr": 3200,
        "price_usd": 11.5,
        "features": [
          "Up to 8 synchronized charts per tab & 25 indicators per chart",
          "400 price + 400 technical alerts & 20,000 historical bars",
          "Second-based intervals & deep backtesting (tick replay requires Ultimate)",
          "Real-time exchange feeds (PSX $4.95/mo, NASDAQ $3/mo) sold separately; 30-day replacement warranty"
        ],
        "limits": "Single active session; saved scripts/layouts do not transfer on account replacement; never connect live brokers to shared seats",
        "badge": "Trader Choice",
        "availability": "InStock"
      }
    ]
  },
  "turnitin-student": {
    "slug": "turnitin-student",
    "name": "Turnitin Access Guide (Orders Paused)",
    "brand": "Turnitin",
    "vendor": "Turnitin, LLC",
    "cat": "Academic Integrity & Institutional Guide",
    "icon": "assets/product-logos/turnitin-student.svg",
    "desc": "Informational guide on university Turnitin access in Pakistan, HEC similarity rules, repository settings, AI detection limits, and official iThenticate ($125+).",
    "url": "tools/turnitin-student.html",
    "starting_price_pkr": 0,
    "starting_price_usd": 0,
    "plans": [
      {
        "plan_id": "PLAN-TURNITIN-STU-1M",
        "name": "Institutional Access Guide (Orders Paused)",
        "plan_type": "Held",
        "duration": "Institutional Only",
        "seats": "University / Authorized Admin",
        "price_pkr": 2800,
        "price_usd": 10,
        "features": [
          "Orders paused: Turnitin does not sell individual student subscriptions",
          "Obtain authorized access via your university Turnitin administrator or HEC focal person",
          "Independent researchers can purchase official iThenticate ($125 single / $300 3-credit)",
          "Review HEC Anti-Plagiarism Policy 2023 & repository privacy rules on this page"
        ],
        "limits": "Orders & document intake paused pending institutional authorization",
        "badge": "Orders Paused",
        "availability": "OutOfStock"
      }
    ]
  }
};
var HELD_PRODUCTS = ["claude-artifacts", "deepseek-pro", "turnitin-student", "udio-ai", "vidiq-boost", "windows-11-pro"];
var currentTool = TOOLS_DATA["chatgpt-plus"];
var currentPlan = currentTool && currentTool.plans && currentTool.plans.length > 0 ? currentTool.plans[0] : null;
var currentPaymentRail = "SadaPay";
var currentDurationMonths = 1;
var currentDiscountPercent = 0;
function getPathPrefix() {
var p = window.location.pathname;
if (p.indexOf('/tools/') !== -1 || p.indexOf('/categories/') !== -1 || p.indexOf('/guides/') !== -1 || p.indexOf('/compare/') !== -1 || p.indexOf('/best/') !== -1) {
return '../';
}
return '';
}
window.setMasterTool = function (slug) {
var tool = TOOLS_DATA[slug];
if (!tool) return;
var prefix = getPathPrefix();
var iconEl = document.getElementById('mToolIcon');
var vendorEl = document.getElementById('mToolVendor');
var titleEl = document.getElementById('mToolTitle');
var descEl = document.getElementById('mToolDesc');
var priceEl = document.getElementById('mToolPrice');
var priceSubEl = document.getElementById('mToolPriceSub');
var waLinkEl = document.getElementById('mWaLink');
var specsLinkEl = document.getElementById('mSpecsLink');
var selectEl = document.getElementById('showcaseToolSelect');
var primaryPlan = tool.plans && tool.plans.length > 0 ? tool.plans[0] : null;
var pricePkr = primaryPlan ? primaryPlan.price_pkr : tool.starting_price_pkr;
var priceUsd = primaryPlan ? primaryPlan.price_usd : tool.starting_price_usd;
if (iconEl) {
iconEl.src = prefix + tool.icon;
iconEl.alt = tool.name + " Official Logo";
}
if (vendorEl) vendorEl.textContent = tool.vendor;
if (titleEl) titleEl.textContent = tool.name + " Subscription";
if (descEl) descEl.textContent = tool.desc;
if (priceEl) priceEl.textContent = "Rs. " + pricePkr.toLocaleString();
if (priceSubEl) priceSubEl.textContent = "PKR (~$" + priceUsd.toFixed(2) + " USD) / month";
if (specsLinkEl) {
specsLinkEl.href = prefix + tool.url;
specsLinkEl.textContent = "View All " + (tool.plans ? tool.plans.length : 1) + " Verified Plans for " + tool.name + " →";
}
var isHeld = HELD_PRODUCTS.indexOf(slug) !== -1;
var waMsg;
if (isHeld) {
waMsg = "Hi AIDigiTools, I am inquiring about current availability and compliance terms for " + tool.name + ". (Inquiry only; not an order confirmation).";
} else {
waMsg = "Hi AIDigiTools, I want to order " + tool.name + " for Rs " + pricePkr + " PKR / $" + priceUsd + " USD via " + currentPaymentRail + ". Please confirm availability and share payment details.";
}
if (waLinkEl) {
waLinkEl.style.setProperty('background', '#047857', 'important');
waLinkEl.style.setProperty('color', '#FFFFFF', 'important');
waLinkEl.style.setProperty('border', '1px solid #047857', 'important');
if (isHeld) {
waLinkEl.innerHTML = '<span style="color:#FFFFFF !important; font-weight:500;">Inquire on WhatsApp &rarr;</span>';
} else {
waLinkEl.innerHTML = '<span style="color:#FFFFFF !important; font-weight:500;">Order via WhatsApp &rarr;</span>';
}
}
if (waLinkEl) {
waLinkEl.href = "https://wa.me/923326861112?text=" + encodeURIComponent(waMsg);
waLinkEl.setAttribute('data-tool-name', tool.name);
waLinkEl.setAttribute('data-tool-price', pricePkr);
waLinkEl.setAttribute('data-price', pricePkr);
waLinkEl.setAttribute('data-currency', 'PKR');
waLinkEl.setAttribute('data-payment-rail', currentPaymentRail);
}
if (selectEl && selectEl.value !== slug) {
selectEl.value = slug;
}
var tabBtns = document.querySelectorAll('.authkit-tab-btn');
tabBtns.forEach(function (btn) {
var id = btn.id || '';
if (id === 'mtab-' + slug) {
btn.classList.add('active');
} else {
btn.classList.remove('active');
}
});
};
window.filterShowcaseCategory = function (catName, btnEl) {
var selectEl = document.getElementById('showcaseToolSelect');
if (!selectEl) return;
var pills = document.querySelectorAll('.authkit-cat-pill');
pills.forEach(function (p) {
p.classList.remove('active');
p.setAttribute('aria-selected', 'false');
});
if (btnEl) {
btnEl.classList.add('active');
btnEl.setAttribute('aria-selected', 'true');
}
var optgroups = selectEl.querySelectorAll('optgroup');
var firstMatchingSlug = null;
optgroups.forEach(function (grp) {
var grpCat = grp.getAttribute('data-cat') || '';
if (catName === 'all' || grpCat === catName) {
grp.style.display = '';
if (!firstMatchingSlug && grp.querySelector('option')) {
firstMatchingSlug = grp.querySelector('option').value;
}
} else {
grp.style.display = 'none';
}
});
if (firstMatchingSlug) {
window.setMasterTool(firstMatchingSlug);
}
};
window.selectPlanInDrawer = function (planId) {
if (!currentTool || !currentTool.plans) return;
var found = currentTool.plans.find(function (p) { return p.plan_id === planId; });
if (found) {
currentPlan = found;
currentDurationMonths = 1;
currentDiscountPercent = 0;
syncDurationPillsUI();
renderDrawerPlans();
updateCartSummary();
}
};
function syncDurationPillsUI() {
var pills = document.querySelectorAll('.duration-pill');
var durationBlock = pills.length ? pills[0].closest('.duration-pills-grid').parentNode : null;
var planDur = currentPlan && currentPlan.duration ? currentPlan.duration.toLowerCase() : '';
var isFixedLongPlan = (planDur.indexOf('12 month') !== -1 || planDur.indexOf('lifetime') !== -1 || planDur.indexOf('year') !== -1);
if (durationBlock) {
durationBlock.style.display = isFixedLongPlan ? 'none' : '';
}
pills.forEach(function (pill) {
var m = parseInt(pill.getAttribute('data-months') || '1', 10);
pill.classList.toggle('active', m === currentDurationMonths);
});
}
window.selectCartDuration = function (months, discountPct) {
currentDurationMonths = parseInt(months, 10) || 1;
currentDiscountPercent = parseFloat(discountPct) || 0;
syncDurationPillsUI();
updateCartSummary();
};
function renderDrawerPlans() {
var container = document.getElementById('drawerPlanSelectorContainer');
if (!container) return;
if (!currentTool.plans || currentTool.plans.length <= 1) {
container.style.display = 'none';
return;
}
container.style.display = 'block';
var html = '<label style="display:block; font-size:0.8125rem; font-weight:500; color:var(--text-secondary); margin-bottom:8px;">Select verified plan</label>';
html += '<div style="display:flex; flex-direction:column; gap:8px;">';
currentTool.plans.forEach(function (plan) {
var isSelected = currentPlan && currentPlan.plan_id === plan.plan_id;
var activeStyle = isSelected
? 'border:1px solid #0369A1; background:#F0F9FF;'
: 'border:1px solid var(--color-border-subtle); background:var(--bg-surface);';
html += '<div onclick="selectPlanInDrawer(\'' + plan.plan_id + '\')" style="padding:10px 12px; border-radius:8px; cursor:pointer; transition:border-color 150ms cubic-bezier(0.22,1,0.36,1), background-color 150ms cubic-bezier(0.22,1,0.36,1); display:flex; justify-content:space-between; align-items:center; ' + activeStyle + '">';
html += '<div>';
html += '<div style="font-size:0.875rem; font-weight:600; color:var(--text-primary);">' + plan.name + '</div>';
html += '<div style="font-size:0.75rem; color:var(--text-muted);">' + plan.duration + ' · ' + plan.seats + '</div>';
html += '</div>';
html += '<div style="text-align:right; font-variant-numeric:tabular-nums;">';
html += '<div style="font-size:0.9375rem; font-weight:600; color:#0369A1;">Rs. ' + plan.price_pkr.toLocaleString() + '</div>';
html += '<div style="font-size:0.75rem; color:var(--text-secondary);">(~$' + plan.price_usd.toFixed(2) + ' USD)</div>';
html += '</div>';
html += '</div>';
});
html += '</div>';
container.innerHTML = html;
}
window.openQuickOrderModal = function (slug, planId) {
var tool = TOOLS_DATA[slug] || currentTool;
currentTool = tool;
if (planId && tool.plans) {
var target = tool.plans.find(function (p) { return p.plan_id === planId; });
if (!target) {
console.error('Invalid planId passed to openQuickOrderModal:', planId);
currentPlan = null;
var warnEl = document.getElementById('drawerInvalidPlanNotice');
if (!warnEl) {
warnEl = document.createElement('div');
warnEl.id = 'drawerInvalidPlanNotice';
warnEl.setAttribute('role', 'alert');
warnEl.style.cssText = 'background:#FEF2F2; border:1px solid #FECACA; color:#991B1B; border-radius:8px; padding:10px 12px; margin-bottom:12px; font-size:0.8125rem;';
var pWrap = document.getElementById('drawerPlanSelectorContainer');
if (pWrap && pWrap.parentNode) pWrap.parentNode.insertBefore(warnEl, pWrap);
}
warnEl.innerHTML = '<strong>Plan verification required:</strong> Requested plan ID (<code>' + String(planId).replace(/[<>&"]/g, '') + '</code>) is not currently active in checkout. Use WhatsApp inquiry below to confirm current availability.';
} else {
var existingWarn = document.getElementById('drawerInvalidPlanNotice');
if (existingWarn) existingWarn.remove();
}
currentPlan = target;
} else if (tool.plans && tool.plans.length > 0) {
currentPlan = tool.plans[0];
} else {
currentPlan = null;
}
window.currentTool = currentTool;
window.currentPlan = currentPlan;
var prefix = getPathPrefix();
var nameEl = document.getElementById('drawerItemName');
var vendorEl = document.getElementById('drawerItemVendor');
var iconEl = document.getElementById('drawerItemIcon');
if (nameEl) nameEl.textContent = tool.name;
if (vendorEl) vendorEl.textContent = tool.vendor + " • " + tool.cat;
if (iconEl) {
iconEl.src = prefix + tool.icon;
iconEl.alt = tool.name + " Icon";
}
var isHeld = HELD_PRODUCTS.indexOf(tool.slug || slug) !== -1;
var holdNotice = document.getElementById('drawerHoldNotice');
if (isHeld) {
if (!holdNotice) {
holdNotice = document.createElement('div');
holdNotice.id = 'drawerHoldNotice';
holdNotice.style.cssText = 'background:#FFFBEB; border:1px solid #FDE68A; border-radius:8px; padding:10px 12px; margin-bottom:12px; font-size:0.8125rem; color:var(--text-secondary);';
holdNotice.innerHTML = '<strong>Direct orders paused:</strong> Direct checkout for this service is on hold pending secondary licensing verification. Inquiries are for stock and compliance verification only and an inquiry is not an order confirmation.';
var planWrap = document.getElementById('drawerPlanSelectorContainer');
if (planWrap && planWrap.parentNode) {
planWrap.parentNode.insertBefore(holdNotice, planWrap);
}
} else {
holdNotice.style.display = 'block';
}
} else if (holdNotice) {
holdNotice.style.display = 'none';
}
renderDrawerPlans();
currentDurationMonths = 1;
currentDiscountPercent = 0;
syncDurationPillsUI();
window.selectCartRail('SadaPay');
var drawer = document.getElementById('cartDrawer');
var backdrop = document.getElementById('cartBackdrop');
if (drawer && backdrop) {
drawer.classList.add('active');
backdrop.classList.add('active');
document.body.style.overflow = 'hidden';
}
};
window.closeQuickOrderModal = function () {
var drawer = document.getElementById('cartDrawer');
var backdrop = document.getElementById('cartBackdrop');
if (drawer && backdrop) {
drawer.classList.remove('active');
backdrop.classList.remove('active');
document.body.style.overflow = '';
}
};
window.selectCartRail = function (railName) {
currentPaymentRail = railName;
var railOptions = document.querySelectorAll('.rail-option');
railOptions.forEach(function (opt) {
if (opt.getAttribute('data-rail') === railName) {
opt.classList.add('active');
} else {
opt.classList.remove('active');
}
});
updateCartSummary();
if (typeof gtag === 'function') {
  var railParams = {
    'payment_rail': railName,
    'tool_slug': currentTool ? (currentTool.slug || '') : '',
    'tool_name': currentTool ? (currentTool.name || '') : '',
    'currency': 'PKR',
    'value': currentPlan ? (currentPlan.price_pkr || 0) : (currentTool ? (currentTool.starting_price_pkr || 0) : 0),
    'transport_type': 'beacon'
  };
  gtag('event', 'payment_rail_selected', railParams);
  gtag('event', 'select_payment_rail', railParams);
}
};
function getAttributionSource() {
  var src = '';
  try {
    var sp = new URLSearchParams(window.location.search || '');
    var utm = sp.get('utm_source');
    if (utm) {
      src = utm.replace(/[^a-zA-Z0-9._-]/g, '').slice(0, 32);
    } else if (document.referrer) {
      var refHost = new URL(document.referrer).hostname.replace(/^www\./, '');
      if (refHost && refHost.indexOf('aidigitools.tech') === -1) {
        src = refHost.slice(0, 32);
      }
    }
    if (src) {
      sessionStorage.setItem('aidigitools_src', src);
    } else {
      src = sessionStorage.getItem('aidigitools_src') || 'direct';
    }
  } catch (e) {
    src = src || 'direct';
  }
  return src || 'direct';
}
function updateCartSummary() {
if (!currentTool) return;
var unitPkr = currentPlan ? currentPlan.price_pkr : currentTool.starting_price_pkr;
var unitUsd = currentPlan ? currentPlan.price_usd : currentTool.starting_price_usd;
var planTitle = currentPlan ? currentPlan.name : (currentTool.name + " Standard Plan");
var planDur = currentPlan && currentPlan.duration ? currentPlan.duration : "1 Month";
var isFixedLongPlan = (planDur.toLowerCase().indexOf('12 month') !== -1 || planDur.toLowerCase().indexOf('lifetime') !== -1 || planDur.toLowerCase().indexOf('year') !== -1);
var mult = isFixedLongPlan ? 1 : (currentDurationMonths || 1);
var discPct = isFixedLongPlan ? 0 : (currentDiscountPercent || 0);
var subtotalPkr = unitPkr * mult;
var discountPkr = Math.round(subtotalPkr * (discPct / 100));
var pricePkr = subtotalPkr - discountPkr;
var priceUsd = (unitUsd * mult) * (1 - discPct / 100);
var duration = isFixedLongPlan ? planDur : (mult === 1 ? planDur : (mult + " Months"));
var subtotalEl = document.getElementById('drawerSubtotal');
var discountRowEl = document.getElementById('drawerDiscountRow');
var discountEl = document.getElementById('drawerDiscount');
var totalPkrEl = document.getElementById('drawerTotalPkr');
var totalUsdEl = document.getElementById('drawerTotalUsd');
var checkoutBtn = document.getElementById('drawerCheckoutBtn');
if (subtotalEl) subtotalEl.textContent = "Rs. " + subtotalPkr.toLocaleString() + " PKR";
if (discountRowEl) discountRowEl.style.display = (discountPkr > 0) ? 'flex' : 'none';
if (discountEl) discountEl.textContent = "- Rs. " + discountPkr.toLocaleString() + " PKR (" + discPct + "%)";
if (totalPkrEl) totalPkrEl.textContent = "Rs. " + pricePkr.toLocaleString() + " PKR";
if (totalUsdEl) totalUsdEl.textContent = "(~$" + priceUsd.toFixed(2) + " USD)";
var isHeld = (HELD_PRODUCTS.indexOf(currentTool.slug || '') !== -1) || (currentPlan && (currentPlan.plan_type === 'Held' || currentPlan.availability === 'OutOfStock'));
var refTag = "[REF: " + (currentTool.slug || 'tool') + " | " + getAttributionSource() + "]";
var waMsg;
if (isHeld) {
waMsg = "Hi AIDigiTools, I am inquiring about current availability and compliance terms for " + currentTool.name + " (" + planTitle + " - " + duration + "). (Inquiry only; not an order confirmation). " + refTag;
if (checkoutBtn) {
checkoutBtn.textContent = "Inquire on WhatsApp";
}
} else {
waMsg = "Hi AIDigiTools, I want to order " + currentTool.name + " (" + planTitle + " - " + duration + ") for Rs. " + pricePkr.toLocaleString() + " PKR (~$" + priceUsd.toFixed(2) + " USD). I prefer paying via " + currentPaymentRail + ". Please confirm availability and share payment details. " + refTag;
if (checkoutBtn) {
checkoutBtn.textContent = "Continue to WhatsApp Order →";
}
}
if (checkoutBtn) {
checkoutBtn.href = "https://wa.me/923326861112?text=" + encodeURIComponent(waMsg);
checkoutBtn.setAttribute('data-tool-name', currentTool.name);
checkoutBtn.setAttribute('data-tool-price', pricePkr);
checkoutBtn.setAttribute('data-price', pricePkr);
checkoutBtn.setAttribute('data-currency', 'PKR');
checkoutBtn.setAttribute('data-payment-rail', currentPaymentRail);
}
window.currentTool = currentTool;
window.currentPlan = currentPlan;
}
document.addEventListener('keydown', function (e) {
if (e.key === 'Escape') {
window.closeQuickOrderModal();
}
});
window.currentSearchQuery = '';
window.currentCategory = '';
window.currentPriceRange = 'all';
window.currentSort = 'featured';
window.compareList = [];
var initialCardOrder = [];
function cacheInitialCardOrder() {
var cards = document.querySelectorAll('.tool-card');
if (cards.length > 0 && initialCardOrder.length === 0) {
initialCardOrder = Array.from(cards);
}
}
window.applyFilters = function () {
cacheInitialCardOrder();
var queryInput = document.getElementById('toolSearchInput');
var priceSelect = document.getElementById('priceFilter');
var sortSelect = document.getElementById('sortSelect');
var clearBtn = document.getElementById('clearSearchBtn');
var resetBtn = document.getElementById('resetFiltersBtn');
var q = (queryInput ? queryInput.value : window.currentSearchQuery || '').toLowerCase().trim();
window.currentSearchQuery = q;
if (clearBtn) {
clearBtn.style.display = q ? 'flex' : 'none';
}
var priceRange = priceSelect ? priceSelect.value : window.currentPriceRange || 'all';
window.currentPriceRange = priceRange;
var sortOrder = sortSelect ? sortSelect.value : window.currentSort || 'featured';
window.currentSort = sortOrder;
var cat = (window.currentCategory || '').toLowerCase().trim();
var isFiltered = (q !== '') || (cat !== '') || (priceRange !== 'all') || (sortOrder !== 'featured');
if (resetBtn) {
resetBtn.style.display = isFiltered ? 'inline-block' : 'none';
}
var cards = document.querySelectorAll('.tool-card');
var grid = document.querySelector('.tools-grid') || document.querySelector('.grid');
var visibleCards = [];
var visibleCount = 0;
cards.forEach(function (card) {
var name = (card.getAttribute('data-name') || '').toLowerCase();
var cardCat = (card.getAttribute('data-category') || '').toLowerCase();
var terms = (card.getAttribute('data-terms') || '').toLowerCase();
var vendor = (card.getAttribute('data-vendor') || '').toLowerCase();
var fullText = card.textContent.toLowerCase();
var pricePkr = parseInt(card.getAttribute('data-price-pkr') || '0', 10);
var matchesQuery = true;
if (q) {
matchesQuery = (name.indexOf(q) !== -1) ||
(terms.indexOf(q) !== -1) ||
(cardCat.indexOf(q) !== -1) ||
(vendor.indexOf(q) !== -1) ||
(fullText.indexOf(q) !== -1);
}
var matchesCat = true;
if (cat) {
matchesCat = (cardCat.indexOf(cat) !== -1) || (terms.indexOf(cat) !== -1);
}
var matchesPrice = true;
if (priceRange === 'under-1000') {
matchesPrice = (pricePkr > 0 && pricePkr < 1000);
} else if (priceRange === '1000-2500') {
matchesPrice = (pricePkr >= 1000 && pricePkr <= 2500);
} else if (priceRange === 'above-2500') {
matchesPrice = (pricePkr > 2500);
}
if (matchesQuery && matchesCat && matchesPrice) {
card.style.display = '';
visibleCount++;
visibleCards.push(card);
} else {
card.style.display = 'none';
}
});
if (grid && visibleCards.length > 1) {
var sortedCards = visibleCards.slice();
if (sortOrder === 'price-asc') {
sortedCards.sort(function (a, b) {
return parseInt(a.getAttribute('data-price-pkr') || '0', 10) - parseInt(b.getAttribute('data-price-pkr') || '0', 10);
});
} else if (sortOrder === 'price-desc') {
sortedCards.sort(function (a, b) {
return parseInt(b.getAttribute('data-price-pkr') || '0', 10) - parseInt(a.getAttribute('data-price-pkr') || '0', 10);
});
} else if (sortOrder === 'name-asc') {
sortedCards.sort(function (a, b) {
var nameA = (a.getAttribute('data-name') || '').toLowerCase();
var nameB = (b.getAttribute('data-name') || '').toLowerCase();
return nameA.localeCompare(nameB);
});
} else if (sortOrder === 'name-desc') {
sortedCards.sort(function (a, b) {
var nameA = (a.getAttribute('data-name') || '').toLowerCase();
var nameB = (b.getAttribute('data-name') || '').toLowerCase();
return nameB.localeCompare(nameA);
});
} else if (sortOrder === 'featured' && initialCardOrder.length > 0) {
sortedCards.sort(function (a, b) {
return initialCardOrder.indexOf(a) - initialCardOrder.indexOf(b);
});
}
sortedCards.forEach(function (c) {
grid.appendChild(c);
});
}
var countEl = document.getElementById('searchCountBadge');
if (countEl) {
countEl.textContent = 'Showing ' + visibleCount + ' of ' + cards.length + ' Tools';
}
var emptyEl = document.getElementById('searchEmptyState');
if (visibleCount === 0 && cards.length > 0) {
if (!emptyEl && grid) {
emptyEl = document.createElement('div');
emptyEl.id = 'searchEmptyState';
emptyEl.className = 'empty-state';
emptyEl.innerHTML = '<span class="empty-state-icon" aria-hidden="true"><svg class="icon-svg" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></span>' +
'<h3 class="empty-state-title">No matching AI tools found</h3>' +
'<p class="empty-state-desc">We could not find any software matching your selected filters (<strong id="emptyQueryText"></strong>). Try a broader keyword or browse all 49 tools below.</p>' +
'<div class="empty-state-suggestions">' +
'<span>Try:</span> ' +
'<button type="button" class="empty-state-chip" onclick="window.applyQuickSearch(\'coding\')">Coding</button>' +
'<button type="button" class="empty-state-chip" onclick="window.applyQuickSearch(\'video\')">Video</button>' +
'<button type="button" class="empty-state-chip" onclick="window.applyQuickSearch(\'claude\')">Claude</button>' +
'<button type="button" class="empty-state-chip" onclick="window.applyQuickSearch(\'midjourney\')">Midjourney</button>' +
'<button type="button" class="empty-state-chip" onclick="window.applyQuickSearch(\'vpn\')">VPN</button>' +
'</div>' +
'<button type="button" class="empty-state-action" onclick="window.resetAllFilters()">Clear filters</button>';
grid.appendChild(emptyEl);
}
if (emptyEl) {
var querySpan = emptyEl.querySelector('#emptyQueryText');
var queryDesc = [];
if (q) queryDesc.push('"' + q + '"');
if (cat) queryDesc.push('Category: ' + cat);
if (priceRange !== 'all') queryDesc.push('Price: ' + priceRange);
if (querySpan) querySpan.textContent = queryDesc.join(' + ') || 'Custom Filter';
emptyEl.style.display = 'block';
}
} else if (emptyEl) {
emptyEl.style.display = 'none';
}
if (window.history && window.history.replaceState) {
var params = new URLSearchParams();
if (q) params.set('q', q);
if (cat) params.set('category', cat);
if (priceRange !== 'all') params.set('price', priceRange);
if (sortOrder !== 'featured') params.set('sort', sortOrder);
var newUrl = window.location.pathname + (params.toString() ? '?' + params.toString() : '');
window.history.replaceState({ q: q, cat: cat, price: priceRange, sort: sortOrder }, '', newUrl);
}
};
window.searchTools = function (query) {
window.currentSearchQuery = query;
window.applyFilters();
};
window.filterCategory = function (category) {
window.currentCategory = category || '';
var buttons = document.querySelectorAll('.cat-pill-btn');
buttons.forEach(function (btn) {
var btnCat = btn.getAttribute('data-cat') || '';
var isActive = (btnCat === category);
btn.classList.toggle('active', isActive);
btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
});
window.applyFilters();
};
window.filterTools = function (category) {
window.filterCategory(category);
};
window.clearSearchInput = function () {
var input = document.getElementById('toolSearchInput');
if (input) input.value = '';
window.currentSearchQuery = '';
window.applyFilters();
};
window.resetAllFilters = function () {
var queryInput = document.getElementById('toolSearchInput');
if (queryInput) queryInput.value = '';
window.currentSearchQuery = '';
var priceSelect = document.getElementById('priceFilter');
if (priceSelect) priceSelect.value = 'all';
window.currentPriceRange = 'all';
var sortSelect = document.getElementById('sortSelect');
if (sortSelect) sortSelect.value = 'featured';
window.currentSort = 'featured';
window.filterCategory('');
};
window.applyQuickSearch = function (term) {
var input = document.getElementById('toolSearchInput');
if (input) input.value = term;
window.currentSearchQuery = term;
window.applyFilters();
};
window.toggleToolsGridView = function () {
var grid = document.getElementById('toolsGrid');
var btn = document.getElementById('gridViewToggleBtn');
if (!grid) return;
var isList = grid.classList.toggle('mobile-list-view');
if (btn) {
btn.setAttribute('aria-pressed', isList ? 'true' : 'false');
var label = btn.querySelector('span');
if (label) label.textContent = isList ? '2-Col Grid' : 'List View';
}
};
window.toggleCompare = function (slug) {
var idx = window.compareList.indexOf(slug);
if (idx !== -1) {
window.compareList.splice(idx, 1);
} else {
if (window.compareList.length >= 3) {
alert('You can compare a maximum of 3 tools side-by-side.');
return;
}
window.compareList.push(slug);
}
updateCompareUI();
};
function updateCompareUI() {
var buttons = document.querySelectorAll('.btn-tool-compare');
buttons.forEach(function (btn) {
var slug = btn.getAttribute('data-slug');
var isSelected = (window.compareList.indexOf(slug) !== -1);
btn.classList.toggle('active', isSelected);
btn.textContent = isSelected ? 'Added' : 'Compare';
btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
var tool = (typeof TOOLS_DATA !== 'undefined') ? TOOLS_DATA[slug] : null;
var toolName = tool ? tool.name : slug;
btn.setAttribute('aria-label', (isSelected ? 'Remove ' : 'Compare ') + toolName + (isSelected ? ' from comparison' : ' with other tools'));
});
var dock = document.getElementById('compareDock');
var countEl = document.getElementById('compareDockCount');
var itemsEl = document.getElementById('compareDockItems');
var modalBtn = document.getElementById('openCompareModalBtn');
if (dock) {
if (window.compareList.length > 0) {
dock.style.display = 'flex';
if (countEl) countEl.textContent = 'Selected (' + window.compareList.length + '/3):';
if (itemsEl) {
itemsEl.innerHTML = window.compareList.map(function (s) {
var tool = TOOLS_DATA[s];
var name = tool ? tool.name : s;
return '<span class="compare-chip">' + name + '</span>';
}).join('');
}
if (modalBtn) {
modalBtn.textContent = 'Compare (' + window.compareList.length + ')';
}
} else {
dock.style.display = 'none';
}
}
}
window.clearComparison = function () {
window.compareList = [];
updateCompareUI();
};
window.openCompareModal = function () {
if (window.compareList.length === 0) return;
var modalBackdrop = document.getElementById('compareModalBackdrop');
var modalBody = document.getElementById('compareModalBody');
if (!modalBackdrop || !modalBody) return;
var tools = window.compareList.map(function (s) {
return TOOLS_DATA[s] || { slug: s, name: s, starting_price_pkr: 0, starting_price_usd: 0, cat: 'AI Software', vendor: 'Verified Vendor', icon: 'assets/product-logos/chatgpt-plus.svg' };
});
var prefix = getPathPrefix();
var html = '<table class="compare-table" role="table">' +
'<thead>' +
'<tr>' +
'<th>Feature / Specification</th>' +
tools.map(function (t) {
return '<th style="text-align:center;">' +
'<img src="' + prefix + t.icon + '" alt="' + t.name + ' Icon" width="40" height="40" style="margin:0 auto 0.5rem; display:block;" loading="lazy" decoding="async">' +
'<strong>' + t.name + '</strong>' +
'<div style="font-size:0.75rem; color:#64748B; font-weight:normal;">' + t.vendor + '</div>' +
'</th>';
}).join('') +
'</tr>' +
'</thead>' +
'<tbody>' +
'<tr>' +
'<th>Starting Price (PKR)</th>' +
tools.map(function (t) {
return '<td style="text-align:center; font-weight:600; color:#0F172A; font-size:1rem; font-variant-numeric:tabular-nums;">Rs. ' + t.starting_price_pkr.toLocaleString() + ' PKR</td>';
}).join('') +
'</tr>' +
'<tr>' +
'<th>USD Equivalent</th>' +
tools.map(function (t) {
return '<td style="text-align:center; color:#475569; font-variant-numeric:tabular-nums;">~$' + t.starting_price_usd.toFixed(2) + ' USD / month</td>';
}).join('') +
'</tr>' +
'<tr>' +
'<th>Category</th>' +
tools.map(function (t) {
return '<td style="text-align:center;">' + t.cat + '</td>';
}).join('') +
'</tr>' +
'<tr>' +
'<th>Access Model</th>' +
tools.map(function (t) {
var isHeld = HELD_PRODUCTS.indexOf(t.slug) !== -1;
var text = isHeld ? 'Direct orders paused' : 'Shared team workspace';
var bg = isHeld ? '#FFFBEB' : '#F1F5F9';
var color = isHeld ? '#B45309' : '#334155';
return '<td style="text-align:center;"><span style="background:' + bg + '; color:' + color + '; padding:4px 8px; border-radius:6px; font-size:0.75rem; font-weight:500;">' + text + '</span></td>';
}).join('') +
'</tr>' +
'<tr>' +
'<th>Delivery Target</th>' +
tools.map(function (t) {
var isHeld = HELD_PRODUCTS.indexOf(t.slug) !== -1;
return isHeld
? '<td style="text-align:center; color:#B45309; font-weight:500;">Paused (Inquire)</td>'
: '<td style="text-align:center; color:#0369A1; font-weight:500;">15-minute target</td>';
}).join('') +
'</tr>' +
'<tr>' +
'<th>Replacement Warranty</th>' +
tools.map(function () {
return '<td style="text-align:center; color:#047857; font-weight:500;">30-day replacement</td>';
}).join('') +
'</tr>' +
'<tr>' +
'<th>Supported Platforms</th>' +
tools.map(function () {
return '<td style="text-align:center; font-size:0.8125rem;">Web, Windows, macOS, iOS, Android</td>';
}).join('') +
'</tr>' +
'<tr>' +
'<th>Action</th>' +
tools.map(function (t) {
var isHeld = HELD_PRODUCTS.indexOf(t.slug) !== -1;
var actionBtn = isHeld
? '<a href="https://wa.me/923326861112?text=Hi%20AIDigiTools,%20I%20am%20inquiring%20about%20availability%20for%20' + encodeURIComponent(t.name) + '.%20(Inquiry%20only;%20not%20an%20order%20confirmation)." target="_blank" rel="noopener noreferrer" class="btn-quick-order" style="width:100%; margin-bottom:6px; text-decoration:none; display:inline-flex; align-items:center; justify-content:center; font-size:0.8125rem;">Inquire</a>'
: '<button type="button" class="btn-quick-order" style="width:100%; margin-bottom:6px;" onclick="closeCompareModal(); openQuickOrderModal(\'' + t.slug + '\')">Quick order</button>';
return '<td style="text-align:center;">' +
actionBtn +
'<a href="' + prefix + t.url + '" style="font-size:0.75rem; color:#0369A1; text-decoration:none; display:block;">Full specs &rarr;</a>' +
'</td>';
}).join('') +
'</tr>' +
'</tbody>' +
'</table>';
modalBody.innerHTML = html;
modalBackdrop.style.display = 'flex';
document.body.style.overflow = 'hidden';
};
window.closeCompareModal = function () {
var modalBackdrop = document.getElementById('compareModalBackdrop');
if (modalBackdrop) {
modalBackdrop.style.display = 'none';
document.body.style.overflow = '';
}
};
document.addEventListener('keydown', function (e) {
if (e.key === 'Escape') {
window.closeQuickOrderModal();
window.closeCompareModal();
}
});
document.addEventListener('DOMContentLoaded', function () {
cacheInitialCardOrder();
var searchInput = document.getElementById('toolSearchInput');
if (searchInput) {
searchInput.addEventListener('input', function (e) {
window.currentSearchQuery = e.target.value;
window.applyFilters();
});
}
document.querySelectorAll('.cat-pill-btn').forEach(function (pill) {
pill.addEventListener('focus', function () {
var container = pill.closest('.category-filter-pills');
if (container && container.scrollWidth > container.clientWidth) {
pill.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}
});
});
if (window.location.search) {
var params = new URLSearchParams(window.location.search);
var q = params.get('q');
var cat = params.get('category');
var price = params.get('price');
var sort = params.get('sort');
if (q && searchInput) searchInput.value = q;
if (price) {
var priceSelect = document.getElementById('priceFilter');
if (priceSelect) priceSelect.value = price;
}
if (sort) {
var sortSelect = document.getElementById('sortSelect');
if (sortSelect) sortSelect.value = sort;
}
if (cat) {
window.filterCategory(cat);
} else if (q || price || sort) {
window.applyFilters();
}
}
});
})();
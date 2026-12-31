import html
import json
import re
from pathlib import Path


class LLMsSync:
    """Synchronizes machine knowledge files (llms.txt and llms-full.txt) with live tools, services, and guides."""

    def __init__(self, root_dir: Path | str = "."):
        self.root = Path(root_dir)
        self._catalog_cache: dict | None = None

    def _load_catalog(self) -> dict:
        if self._catalog_cache is not None:
            return self._catalog_cache
        catalog_path = self.root / "scripts" / "tools_catalog.json"
        if catalog_path.exists():
            try:
                self._catalog_cache = json.loads(catalog_path.read_text(encoding="utf-8"))
                return self._catalog_cache
            except Exception:
                pass
        self._catalog_cache = {}
        return self._catalog_cache

    def _extract_jsonld_price(self, content: str) -> str | None:
        for block in re.findall(
            r'<script[^>]*type=["\']application/ld\+json["\'][^>]*>(.*?)</script>',
            content,
            re.IGNORECASE | re.DOTALL,
        ):
            try:
                data = json.loads(block.strip())
            except Exception:
                continue
            nodes = data.get("@graph", [data]) if isinstance(data, dict) else (data if isinstance(data, list) else [])
            for node in nodes:
                if not isinstance(node, dict):
                    continue
                offers = node.get("offers")
                if isinstance(offers, dict):
                    price = offers.get("price") or offers.get("lowPrice")
                    curr = offers.get("priceCurrency", "PKR")
                    if price is not None and curr == "PKR":
                        try:
                            num = int(float(str(price).replace(",", "")))
                            if num > 0:
                                return f"Rs. {num:,}"
                        except Exception:
                            pass
        return None

    def extract_meta(self, file_path: Path) -> dict:
        content = file_path.read_text(encoding="utf-8")
        title_m = re.search(r'<title[^>]*>(.*?)</title>', content, re.IGNORECASE | re.DOTALL)
        raw_title = title_m.group(1).split('|')[0].strip() if title_m else file_path.stem
        title = html.unescape(re.sub(r'\s+', ' ', raw_title)).strip()

        desc_m = re.search(
            r'<meta[^>]*name=["\']description["\'][^>]*content=["\'](.*?)["\']',
            content,
            re.IGNORECASE | re.DOTALL,
        ) or re.search(
            r'<meta[^>]*content=["\'](.*?)["\'][^>]*name=["\']description["\']',
            content,
            re.IGNORECASE | re.DOTALL,
        )
        desc = html.unescape(re.sub(r'\s+', ' ', desc_m.group(1))).strip() if desc_m else ""

        rel_path = file_path.relative_to(self.root).as_posix() if file_path.is_relative_to(self.root) else file_path.as_posix().lstrip('./')

        # Canonical price resolution: catalog JSON -> JSON-LD Offer price -> Custom Inquiry
        price = "Custom Inquiry"
        catalog = self._load_catalog()
        if rel_path.startswith("tools/") and file_path.stem in catalog:
            pkr = catalog[file_path.stem].get("starting_price_pkr", 0)
            if pkr and int(pkr) > 0:
                price = f"Rs. {int(pkr):,}"
        else:
            jl_price = self._extract_jsonld_price(content)
            if jl_price:
                price = jl_price

        return {
            "title": title,
            "description": desc,
            "price": price,
            "rel_path": rel_path,
            "url": f"https://aidigitools.tech/{rel_path}",
        }

    def generate_llms_txt(self) -> str:
        lines = [
            "# AIDigiTools — Verified AI Subscriptions & Digital Engineering Services in Pakistan",
            "",
            "> AIDigiTools (https://aidigitools.tech) is Pakistan's premier verified AI software subscription marketplace and enterprise digital engineering agency.",
            "> We offer direct domestic Pakistani payment settlement (Raast Instant 0% fee, Bank Alfalah / Meezan IBFT, SadaPay, NayaPay, JazzCash, EasyPaisa, Wise, and USDT TRC-20) with WhatsApp concierge routing (+92 332 6861112) and a 30-day replacement warranty.",
            "",
            "## Machine-Readable Agent & Pricing Endpoints",
            "- [Official PKR Pricing Index (Markdown)](https://aidigitools.tech/pricing.md): Token-efficient Markdown pricing table for all 49+ AI subscriptions and 19 agency services in PKR.",
            "- [A2A Agent Discovery Card (JSON)](https://aidigitools.tech/.well-known/agent-card.json): 2027 Agent-to-Agent discovery metadata, capabilities, and WhatsApp order endpoint.",
            "- [Full LLM Corpus (llms-full.txt)](https://aidigitools.tech/llms-full.txt): Complete product, service, SLA, and payment-rail catalog.",
            "- [Agent Operational Guide (agents.md)](https://aidigitools.tech/agents.md): Structured agent instructions for catalog lookup and WhatsApp order routing.",
            "- [XML Sitemap](https://aidigitools.tech/sitemap.xml): Canonical index of all public URLs.",
            "",
            "## Main Sections",
            "- [Home & Storefront](https://aidigitools.tech/): Official digital marketplace index for 49+ AI subscriptions, developer stacks, and student software licenses in Pakistan.",
            "- [Digital & Engineering Services](https://aidigitools.tech/services.html): Professional agency services hub covering academic verification, full-stack engineering, automation, and cloud security.",
            "- [Bundle Deals & Special Packs](https://aidigitools.tech/deals.html): Curated software bundles including Creator Studio, Developer Power Suite, and Autonomous Operations kits.",
            "- [AI Tools & Engineering Blog](https://aidigitools.tech/blog.html): Technical guides, benchmarks, pricing comparisons, and local payment workflows for Pakistani creators and engineers.",
            "- [About AIDigiTools](https://aidigitools.tech/about.html): Enterprise credentials, security standards, team structure, and domestic payment compliance disclosures.",
            "- [Contact & Concierge Desk](https://aidigitools.tech/contact.html): Live technical desk, 15-minute WhatsApp SLA (+92 332 6861112), and official email concierge.",
            "",
            "## Core Product Offerings",
            "",
        ]

        tools_dir = self.root / "tools"
        if tools_dir.exists():
            for p in sorted(tools_dir.glob("*.html")):
                meta = self.extract_meta(p)
                lines.append(f"- [{meta['title']}]({meta['url']}): {meta['description']} (Pricing: {meta['price']})")

        services_dir = self.root / "services"
        if services_dir.exists():
            service_pages = sorted(services_dir.glob("*.html"))
            if service_pages:
                lines.extend([
                    "",
                    "## Digital & Engineering Services",
                    "- [Services Hub](https://aidigitools.tech/services.html): Complete directory of professional AI automation, academic, and cloud engineering services in Pakistan.",
                ])
                for p in service_pages:
                    meta = self.extract_meta(p)
                    price_suffix = f" (Starting: {meta['price']})" if meta['price'] != "Custom Inquiry" else ""
                    lines.append(f"- [{meta['title']}]({meta['url']}): {meta['description']}{price_suffix}")

        lines.extend([
            "",
            "## Software Bundles & Discounts",
            "- [Bundle Deals & Packs](https://aidigitools.tech/deals.html): Creator Studio, Developer Power Suite, and Privacy Pack.",
        ])

        categories_dir = self.root / "categories"
        if categories_dir.exists():
            lines.extend(["", "## Tool Category Hubs", ""])
            for p in sorted(categories_dir.glob("*.html")):
                meta = self.extract_meta(p)
                lines.append(f"- [{meta['title']}]({meta['url']}): {meta['description']}")

        lines.extend(["", "## Comparisons & Curated Rankings", ""])

        for subdir in ("compare", "best", "guides", "blog"):
            d = self.root / subdir
            if d.exists():
                for p in sorted(d.glob("*.html")):
                    meta = self.extract_meta(p)
                    lines.append(f"- [{meta['title']}]({meta['url']}): {meta['description']}")

        lines.extend([
            "",
            "## Operational Rails & Corporate Identity",
            "- [About Company](https://aidigitools.tech/about.html): Founding mission, digital concierge model, and customer support standards.",
            "- [Customer Help Desk](https://aidigitools.tech/contact.html): Real human assistance from Muzaffargarh via WhatsApp (+92 332 6861112) and email (support@aidigitools.tech).",
            "- [Digital Delivery Policy & SLA](https://aidigitools.tech/shipping-policy.html): Free electronic delivery (Rs. 0) with a 15-minute target fulfillment.",
            "- [Payment Rails & Protection](https://aidigitools.tech/policies.html#payments): EasyPaisa, JazzCash, SadaPay, Raast, Bank IBFT, Wise, and Crypto USDT.",
            "- [Replacement Warranty](https://aidigitools.tech/policies.html#refunds): 30-day replacement warranty policy (account replacement support for access disruption; refunds not provided once credentials are issued).",
            "- [Privacy Policy](https://aidigitools.tech/privacy.html): Data handling and privacy disclosures.",
            "- [Terms & Conditions](https://aidigitools.tech/terms.html): Prepaid fixed-term order terms and acceptable use.",
            "- [Warranty Policy](https://aidigitools.tech/warranty.html): 30-day replacement warranty coverage and exclusions.",
            "- [Refund Policy](https://aidigitools.tech/refunds.html): Replacement-first policy once credentials are issued.",
            "- [Affiliate Disclosure & Transparency](https://aidigitools.tech/affiliate-disclosure.html): Independent reseller disclosures and advertising transparency.",
        ])

        return "\n".join(lines) + "\n"

    def generate_llms_full_txt(self) -> str:
        base_index = self.generate_llms_txt().strip()
        lines = [base_index, "", "## Detailed Software Product Specifications & Technical Profiles", ""]

        catalog = self._load_catalog()
        for slug, info in sorted(catalog.items()):
            name = info.get("name", slug)
            vendor = info.get("vendor", info.get("brand", "AIDigiTools"))
            cat = info.get("category_label", info.get("category_key", "Software"))
            pkr = info.get("starting_price_pkr", 0)
            usd = info.get("starting_price_usd", 0.0)
            desc = info.get("description", "Verified subscription access via WhatsApp delivery.")
            plans = info.get("plans", [])
            features_list = plans[0]["features"] if (plans and "features" in plans[0]) else []
            feat_str = " — ".join(features_list) if features_list else desc

            lines.append(f"### {name}")
            lines.append(f"- Canonical URL: https://aidigitools.tech/tools/{slug}.html")
            lines.append(f"- Vendor: {vendor}")
            lines.append(f"- Category: {cat}")
            lines.append(f"- Starting Price: Rs. {pkr:,} PKR (~${usd:.2f} USD)")
            lines.append(f"- Features: {feat_str}")
            lines.append("- Delivery Target: 15 Minutes via WhatsApp concierge (03326861112)")
            lines.append("- Warranty: 30-Day Replacement Warranty")
            lines.append("- Payment Rails: EasyPaisa, JazzCash, SadaPay, Raast, Bank IBFT, Wise, Crypto USDT")
            lines.append("")

        services_dir = self.root / "services"
        if services_dir.exists():
            service_pages = sorted(services_dir.glob("*.html"))
            if service_pages:
                lines.extend(["## Detailed Digital & Engineering Service Profiles", ""])
                for p in service_pages:
                    meta = self.extract_meta(p)
                    lines.append(f"### {meta['title']}")
                    lines.append(f"- Canonical URL: {meta['url']}")
                    lines.append(f"- Summary: {meta['description']}")
                    lines.append(f"- Starting Price: {meta['price']}")
                    lines.append("- Concierge Contact: https://wa.me/923326861112 (+92 332 6861112)")
                    lines.append("")

        return "\n".join(lines) + "\n"

    def sync(self) -> dict:
        content_brief = self.generate_llms_txt()
        content_full = self.generate_llms_full_txt()

        # Integrity guard: never overwrite llms.txt / llms-full.txt without /services/ links
        services_dir = self.root / "services"
        if services_dir.exists() and list(services_dir.glob("*.html")):
            if "/services/" not in content_brief or "/services/" not in content_full:
                raise RuntimeError(
                    "LLMsSync integrity guard failed: generated output is missing /services/ deep links."
                )

        llms_path = self.root / "llms.txt"
        llms_full_path = self.root / "llms-full.txt"

        llms_path.write_text(content_brief, encoding="utf-8", newline="\n")
        llms_full_path.write_text(content_full, encoding="utf-8", newline="\n")

        # Keep static/ mirror in sync when present
        static_dir = self.root / "static"
        if static_dir.exists():
            (static_dir / "llms.txt").write_text(content_brief, encoding="utf-8", newline="\n")
            (static_dir / "llms-full.txt").write_text(content_full, encoding="utf-8", newline="\n")

        return {
            "status": "SUCCESS",
            "llms_path": str(llms_path),
            "llms_full_path": str(llms_full_path),
            "service_links_brief": content_brief.count("/services/"),
            "service_links_full": content_full.count("/services/"),
            "bytes_brief": len(content_brief.encode("utf-8")),
            "bytes_full": len(content_full.encode("utf-8")),
            "bytes_written": len(content_brief.encode("utf-8")) + len(content_full.encode("utf-8")),
        }

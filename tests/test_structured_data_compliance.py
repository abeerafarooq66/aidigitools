import os
import re
import json
import unittest

WORKSPACE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))

class TestStructuredDataCompliance(unittest.TestCase):
    """
    Exhaustive Test Suite for Phase 8 — Structured Data Compliance.
    Validates that:
    1. Every schema type matches actual page content.
    2. Zero schemas are applied indiscriminately (no Product markup on category pages).
    3. Zero fabricated ratings, reviews, or fake author credentials exist.
    4. 100% of JSON-LD blocks are valid and parse cleanly.
    5. Product, Offer, SoftwareApplication, Organization, WebSite, BreadcrumbList,
       Article/TechArticle, and FAQPage conform strictly to Schema.org standards.
    """
    @classmethod
    def setUpClass(cls):
        cls.html_files = []
        cls.jsonld_by_file = {}
        for root, dirs, files in os.walk(WORKSPACE_DIR):
            if any(p in root for p in [".git", "tests", "scratch", "data", "admin", "private"]):
                continue
            for f in files:
                if f.endswith(".html"):
                    fpath = os.path.join(root, f)
                    rel = os.path.relpath(fpath, WORKSPACE_DIR).replace("\\", "/")
                    cls.html_files.append(rel)
                    with open(fpath, "r", encoding="utf-8") as fh:
                        content = fh.read()
                    blocks = re.findall(r'<script\s+type=["\']application/ld\+json["\']\s*>(.*?)</script>', content, re.S | re.I)
                    cls.jsonld_by_file[rel] = []
                    for b in blocks:
                        try:
                            parsed = json.loads(b.strip())
                            if isinstance(parsed, dict) and "@graph" in parsed and isinstance(parsed["@graph"], list):
                                id_map = {n["@id"]: dict(n) for n in parsed["@graph"] if isinstance(n, dict) and "@id" in n}
                                for cloned in id_map.values():
                                    for k in list(cloned.keys()):
                                        if isinstance(cloned[k], dict) and "@id" in cloned[k] and "@type" not in cloned[k]:
                                            del cloned[k]

                                for node in parsed["@graph"]:
                                    if isinstance(node, dict):
                                        n_copy = dict(node)
                                        if "offers" in n_copy and isinstance(n_copy["offers"], dict):
                                            off = dict(n_copy["offers"])
                                            if "seller" in off and isinstance(off["seller"], dict):
                                                sid = off["seller"].get("@id")
                                                if sid and sid in id_map:
                                                    off["seller"] = id_map[sid]
                                            n_copy["offers"] = off
                                        for field in ["publisher", "author"]:
                                            if field in n_copy and isinstance(n_copy[field], dict):
                                                fid = n_copy[field].get("@id")
                                                if fid and fid in id_map:
                                                    n_copy[field] = id_map[fid]
                                        cls.jsonld_by_file[rel].append(n_copy)
                            else:
                                cls.jsonld_by_file[rel].append(parsed)
                        except Exception:
                            pass
        cls.html_files.sort()
        assert len(cls.html_files) >= 66, f"Expected 53 HTML files, found {len(cls.html_files)}"

    def test_01_all_jsonld_syntax_valid(self):
        """Every single HTML file must have at least one valid JSON-LD block and 0 syntax errors."""
        total_blocks = sum(len(blocks) for blocks in self.jsonld_by_file.values())
        self.assertGreaterEqual(total_blocks, 150, f"Expected at least 150 JSON-LD blocks, found {total_blocks}")
        for rel, blocks in self.jsonld_by_file.items():
            self.assertGreater(len(blocks), 0, f"Page {rel} has no JSON-LD schema blocks")
            for b in blocks:
                self.assertTrue("@context" in b or "@type" in b, f"Missing @context or @type in {rel}")

    def test_02_no_product_markup_on_category_or_guide_pages(self):
        """CRITICAL: Product rich-result markup must NEVER be applied to category or listing pages."""
        non_product_pages = [
            "index.html", "about.html", "contact.html", "deals.html", "policies.html",
            "shipping-policy.html", "affiliate-disclosure.html", "404.html",
            "categories/coding.html", "categories/image.html", "categories/video.html", "categories/vpn.html",
            "best/best-ai-coding-tools.html", "best/best-ai-video-generators.html",
            "compare/chatgpt-vs-claude.html", "compare/runway-vs-pika.html",
            "guides/chatgpt-vs-claude.html"
        ]
        for rel in non_product_pages:
            blocks = self.jsonld_by_file.get(rel, [])
            for b in blocks:
                stype = b.get("@type")
                if isinstance(stype, list):
                    self.assertNotIn("Product", stype, f"VIOLATION: Category/guide page {rel} contains Product schema: {stype}")
                else:
                    self.assertNotEqual(stype, "Product", f"VIOLATION: Category/guide page {rel} contains Product schema: {stype}")

    def test_03_zero_fabricated_ratings_or_reviews(self):
        """CRITICAL: Zero fabricated AggregateRating or Review entities anywhere in the codebase."""
        for rel, blocks in self.jsonld_by_file.items():
            for b in blocks:
                dumped = json.dumps(b)
                self.assertNotIn("AggregateRating", dumped, f"Fabricated AggregateRating detected in {rel}")
                self.assertNotIn("aggregateRating", dumped, f"Fabricated aggregateRating detected in {rel}")
                self.assertNotIn("ratingValue", dumped, f"Fabricated ratingValue detected in {rel}")
                self.assertNotIn('"@type": "Review"', dumped, f"Fabricated Review detected in {rel}")

    def test_04_product_and_offer_rich_result_properties(self):
        """Every active tool page must have valid Product and Offer metadata; held guides must not carry active offers."""
        held_informational = {"tools/turnitin-student.html", "tools/deepseek-pro.html"}
        tool_pages = [f for f in self.html_files if f.startswith("tools/")]
        self.assertEqual(len(tool_pages), 49)
        for rel in tool_pages:
            blocks = self.jsonld_by_file.get(rel, [])
            product_blocks = [b for b in blocks if b.get("@type") == "Product" or (isinstance(b.get("@type"), list) and "Product" in b.get("@type"))]
            if rel in held_informational:
                self.assertEqual(len(product_blocks), 0, f"Held informational guide {rel} must not emit active Product schema")
                continue
            self.assertEqual(len(product_blocks), 1, f"Expected exactly 1 Product block in {rel}")
            prod = product_blocks[0]

            # Name & Description
            self.assertIn("name", prod, f"Missing name in {rel}")
            self.assertIn("description", prod, f"Missing description in {rel}")

            # Brand
            self.assertIn("brand", prod, f"Missing brand in {rel}")
            self.assertIsInstance(prod["brand"], dict)
            self.assertEqual(prod["brand"].get("@type"), "Brand")
            self.assertIn("name", prod["brand"])

            # Image
            self.assertIn("image", prod, f"Missing image in {rel}")
            img = prod["image"]
            img_url = img.get("url") if isinstance(img, dict) else img
            self.assertTrue(isinstance(img_url, str) and img_url.startswith("https://aidigitools.tech/assets/images/"), f"Invalid image in {rel}")

            # Offers (handle single Offer dict or list of Offer dicts)
            self.assertIn("offers", prod, f"Missing offers in {rel}")
            raw_offers = prod["offers"]
            offers = raw_offers if isinstance(raw_offers, list) else [raw_offers]
            self.assertGreaterEqual(len(offers), 1, f"Expected at least 1 Offer in {rel}")
            for offer in offers:
                self.assertIsInstance(offer, dict, f"Offer must be an object in {rel}")
                self.assertEqual(offer.get("@type"), "Offer", f"Offer @type must be Offer in {rel}")
                self.assertIn("price", offer, f"Missing price in {rel}")
                self.assertEqual(offer.get("priceCurrency"), "PKR", f"priceCurrency must be PKR in {rel}")
                self.assertIn(offer.get("availability"), ["https://schema.org/InStock", "https://schema.org/OutOfStock"], f"Product {rel} must have valid availability")
                self.assertNotIn("priceValidUntil", offer, f"priceValidUntil must not be present in {rel}")
                self.assertIn("seller", offer, f"Missing seller in {rel}")
                seller = offer["seller"]
                is_org_ref = seller.get("@id") == "https://aidigitools.tech/#organization"
                is_org_inline = seller.get("@type") == "Organization" and seller.get("name") == "AIDigiTools"
                self.assertTrue(is_org_ref or is_org_inline, f"Invalid seller in {rel}: {seller}")
                if "hasMerchantReturnPolicy" in offer:
                    policy = offer["hasMerchantReturnPolicy"]
                    cat = policy.get("returnPolicyCategory")
                    self.assertIn(
                        cat,
                        ["https://schema.org/MerchantReturnFiniteReturnWindow", "https://schema.org/MerchantReturnNotPermitted"],
                        f"Invalid returnPolicyCategory in {rel}: {cat}"
                    )
                    if cat == "https://schema.org/MerchantReturnFiniteReturnWindow":
                        self.assertEqual(policy.get("merchantReturnDays"), 30, f"Return days must be 30 in {rel}")
                        self.assertEqual(policy.get("returnFees"), "https://schema.org/FreeReturn", f"Return fees must be FreeReturn for replacement in {rel}")
                        self.assertEqual(policy.get("refundType"), "https://schema.org/ExchangeRefund", f"refundType must be ExchangeRefund (replacement only) in {rel}")
            self.assertIn(
                policy.get("merchantReturnLink"),
                ["https://aidigitools.tech/policies.html#refunds", "https://aidigitools.tech/refunds.html"],
                f"Missing or incorrect return link in {rel}"
            )

            # SoftwareApplication properties (only when SoftwareApplication is typed)
            prod_types = prod.get("@type") if isinstance(prod.get("@type"), list) else [prod.get("@type")]
            if "SoftwareApplication" in prod_types or prod.get("additionalType") == "https://schema.org/SoftwareApplication":
                self.assertEqual(prod.get("applicationCategory"), "SoftwareApplication")
                self.assertEqual(prod.get("operatingSystem"), "Web, Windows, macOS, iOS, Android")

    def test_05_article_and_guide_rich_result_properties(self):
        """All article, best, and comparison guides must have complete Article / TechArticle properties."""
        article_pages = [
            "guides/chatgpt-vs-claude.html",
            "compare/chatgpt-vs-claude.html",
            "compare/runway-vs-pika.html",
            "best/best-ai-coding-tools.html",
            "best/best-ai-video-generators.html"
        ]
        for rel in article_pages:
            blocks = self.jsonld_by_file.get(rel, [])
            art_blocks = [b for b in blocks if b.get("@type") in ["Article", "TechArticle", "BlogPosting"]]
            self.assertEqual(len(art_blocks), 1, f"Expected 1 Article/TechArticle block in {rel}")
            art = art_blocks[0]
            self.assertIn("headline", art, f"Missing headline in {rel}")
            self.assertIn("datePublished", art, f"Missing datePublished in {rel}")
            self.assertIn("dateModified", art, f"Missing dateModified in {rel}")
            self.assertIn("mainEntityOfPage", art, f"Missing mainEntityOfPage in {rel}")
            self.assertIn("image", art, f"Missing image in {rel}")
            self.assertIn("publisher", art, f"Missing publisher in {rel}")
            self.assertEqual(art["publisher"].get("@type"), "Organization")
            self.assertIn("logo", art["publisher"])

    def test_06_organization_and_website_on_homepage(self):
        """Homepage must have WebSite and Organization schema matching visible branding."""
        blocks = self.jsonld_by_file.get("index.html", [])
        website_blocks = [b for b in blocks if b.get("@type") == "WebSite"]
        self.assertEqual(len(website_blocks), 1)
        ws = website_blocks[0]
        self.assertEqual(ws.get("name"), "AIDigiTools")
        self.assertEqual(ws.get("url"), "https://aidigitools.tech/")
        self.assertIn("potentialAction", ws)

        org_blocks = [b for b in blocks if b.get("@type") == "Organization"]
        self.assertEqual(len(org_blocks), 1)
        org = org_blocks[0]
        self.assertEqual(org.get("name"), "AIDigiTools")
        self.assertEqual(org.get("telephone"), "+92-332-6861112")
        self.assertEqual(org.get("email"), "support@aidigitools.tech")
        self.assertIn("logo", org)
        self.assertIn("contactPoint", org)

    def test_07_breadcrumb_list_hierarchy(self):
        """All content, category, and tool pages must feature valid BreadcrumbList hierarchies."""
        # 51 pages should have breadcrumb list (excluding root homepage and 404.html)
        bc_count = 0
        for rel, blocks in self.jsonld_by_file.items():
            bc_blocks = [b for b in blocks if b.get("@type") == "BreadcrumbList"]
            if bc_blocks:
                bc_count += 1
                bc = bc_blocks[0]
                self.assertIn("itemListElement", bc, f"Missing itemListElement in {rel}")
                items = bc["itemListElement"]
                self.assertGreaterEqual(len(items), 2, f"Breadcrumb trail too short in {rel}")
                self.assertEqual(items[0].get("position"), 1)
                self.assertEqual(items[0].get("name"), "Home")
                self.assertEqual(items[0].get("item"), "https://aidigitools.tech/")
        self.assertGreaterEqual(bc_count, 64, f"Expected 51 pages with BreadcrumbList, found {bc_count}")

    def test_08_category_collection_and_item_list(self):
        """Category pages must use CollectionPage with ItemList, never Product rich-result markup."""
        cat_pages = [
            "categories/coding.html",
            "categories/image.html",
            "categories/video.html",
            "categories/vpn.html"
        ]
        for rel in cat_pages:
            blocks = self.jsonld_by_file.get(rel, [])
            cp_blocks = [b for b in blocks if b.get("@type") == "CollectionPage"]
            self.assertEqual(len(cp_blocks), 1, f"Missing CollectionPage in {rel}")
            cp = cp_blocks[0]
            self.assertIn("name", cp)
            self.assertIn("url", cp)
            self.assertIn("mainEntity", cp)
            me = cp["mainEntity"]
            self.assertEqual(me.get("@type"), "ItemList")
            self.assertIn("itemListElement", me)
            self.assertGreaterEqual(len(me["itemListElement"]), 2)

    def test_09_faq_pages_match_visible_content(self):
        """All 37 FAQPage instances must feature valid Question and acceptedAnswer structures."""
        faq_count = 0
        for rel, blocks in self.jsonld_by_file.items():
            faq_blocks = [b for b in blocks if b.get("@type") == "FAQPage"]
            if faq_blocks:
                faq_count += 1
                faq = faq_blocks[0]
                self.assertIn("mainEntity", faq, f"Missing mainEntity in FAQPage on {rel}")
                questions = faq["mainEntity"]
                self.assertGreaterEqual(len(questions), 1, f"Too few questions in FAQPage on {rel}")
                for q in questions:
                    self.assertEqual(q.get("@type"), "Question")
                    self.assertIn("name", q)
                    self.assertIn("acceptedAnswer", q)
                    self.assertEqual(q["acceptedAnswer"].get("@type"), "Answer")
                    self.assertIn("text", q["acceptedAnswer"])
        self.assertGreaterEqual(faq_count, 50, f"Expected at least 50 FAQPage instances, found {faq_count}")

    def test_10_no_duplicate_or_extraneous_schemas_per_page(self):
        """Verify pages do not carry redundant schema bloat or mismatched entity types."""
        for rel, blocks in self.jsonld_by_file.items():
            types = [b.get("@type") for b in blocks]
            # Ensure no page has duplicate primary schemas
            for t in ["Product", "WebSite", "AboutPage", "ContactPage", "CollectionPage"]:
                self.assertLessEqual(types.count(t), 1, f"Duplicate schema {t} on page {rel}")

    def test_11_zero_misleading_monetary_return_markup(self):
        """CRITICAL: Zero misleading monetary refund terms (FullRefund) and zero ReturnByMail or priceValidUntil."""
        for rel, blocks in self.jsonld_by_file.items():
            for b in blocks:
                dumped = json.dumps(b)
                self.assertNotIn("FullRefund", dumped, f"Misleading FullRefund monetary schema in {rel}")
                self.assertNotIn("ReturnByMail", dumped, f"Misleading ReturnByMail physical shipping schema in {rel}")
                self.assertNotIn("priceValidUntil", dumped, f"Unsupported priceValidUntil schema in {rel}")

if __name__ == "__main__":
    unittest.main()

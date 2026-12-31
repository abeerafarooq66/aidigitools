import datetime
import subprocess
import xml.etree.ElementTree as ET
from pathlib import Path


def _get_git_lastmod(root: Path, rel_path: str) -> str:
    """Returns last committed date (YYYY-MM-DD) for rel_path, falling back to mtime or today."""
    try:
        res = subprocess.run(
            ["git", "log", "-1", "--format=%as", "--", rel_path],
            cwd=str(root),
            capture_output=True,
            text=True,
            check=True,
        )
        date_str = res.stdout.strip()
        if len(date_str) == 10 and date_str[4] == "-" and date_str[7] == "-":
            return date_str
    except Exception:
        pass
    try:
        mtime = (root / rel_path).stat().st_mtime
        return datetime.date.fromtimestamp(mtime).isoformat()
    except Exception:
        return datetime.date.today().isoformat()


def _priority_and_freq_for_root(filename: str) -> tuple[str, str]:
    if filename == "index.html":
        return ("daily", "1.0")
    if filename in ("blog.html", "deals.html", "services.html"):
        return ("daily", "0.9")
    if filename in ("about.html", "contact.html"):
        return ("monthly", "0.8")
    if filename == "shipping-policy.html":
        return ("monthly", "0.7")
    return ("monthly", "0.6")


def generate_sitemap(root_dir: Path | str = "."):
    root = Path(root_dir).resolve()
    domain = "https://aidigitools.tech"

    excluded_root = {"404.html"}
    preferred_root_order = [
        "index.html",
        "blog.html",
        "deals.html",
        "services.html",
        "about.html",
        "contact.html",
        "shipping-policy.html",
        "policies.html",
        "affiliate-disclosure.html",
        "privacy.html",
        "terms.html",
        "warranty.html",
        "refunds.html",
    ]

    discovered_root = sorted(
        f.name
        for f in root.glob("*.html")
        if f.name not in excluded_root
        and not f.name.startswith("temp")
        and not f.name.startswith("test")
    )
    root_files = [f for f in preferred_root_order if f in discovered_root]
    root_files += [f for f in discovered_root if f not in root_files]

    urls = []
    seen_locs = set()

    # 1. Primary & Legal Root Pages (all indexable *.html at repo root)
    for filename in root_files:
        loc = f"{domain}/" if filename == "index.html" else f"{domain}/{filename}"
        if loc in seen_locs:
            continue
        seen_locs.add(loc)
        freq, priority = _priority_and_freq_for_root(filename)
        lastmod = _get_git_lastmod(root, filename)
        urls.append(f"""  <url>
    <loc>{loc}</loc>
    <lastmod>{lastmod}</lastmod>
    <changefreq>{freq}</changefreq>
    <priority>{priority}</priority>
  </url>""")

    # 2. Indexable Content & Product Directories (includes services/)
    dir_configs = [
        ("tools", "weekly", "0.9"),
        ("services", "weekly", "0.85"),
        ("categories", "weekly", "0.9"),
        ("compare", "weekly", "0.8"),
        ("best", "weekly", "0.8"),
        ("guides", "weekly", "0.8"),
        ("blog", "weekly", "0.8"),
    ]

    for dir_name, freq, priority in dir_configs:
        d = root / dir_name
        if d.exists():
            for f in sorted(d.glob("*.html")):
                rel_path = f"{dir_name}/{f.name}"
                loc = f"{domain}/{rel_path}"
                if loc in seen_locs:
                    continue
                seen_locs.add(loc)
                lastmod = _get_git_lastmod(root, rel_path)
                urls.append(f"""  <url>
    <loc>{loc}</loc>
    <lastmod>{lastmod}</lastmod>
    <changefreq>{freq}</changefreq>
    <priority>{priority}</priority>
  </url>""")

    joined = "\n".join(urls)
    sitemap_content = f"""<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
{joined}
</urlset>
"""
    # Validate XML syntax before writing
    ET.fromstring(sitemap_content)

    sitemap_path = root / "sitemap.xml"
    sitemap_path.write_text(sitemap_content, encoding="utf-8", newline="\n")
    print(f"[Sitemap] Generated sitemap.xml with {len(urls)} URLs at {sitemap_path}")
    return len(urls)


if __name__ == "__main__":
    generate_sitemap()

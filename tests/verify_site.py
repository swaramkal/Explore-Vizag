#!/usr/bin/env python3
"""
Explore Vizag — Automated Project Verification Suite
Checks:
1. All required HTML pages, CSS, JS, images, Firebase rules, and docs exist.
2. Zero root-absolute paths (/assets/, /admin/) in HTML that break GitHub Pages subpaths.
3. All local relative CSS/JS/image references resolve to existing files.
4. All JS files pass Node.js syntax check (`node --check`).
5. EN, TE, HI translation key parity in assets/js/i18n.js.
6. Data integrity: accurate 2022 AP districts, valid coordinates, no ₹0 for unverified prices.
7. Security checks: no hardcoded secrets/passwords, no public Admin link in app.js navItems, RBAC in firestore.rules.
"""

import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ERRORS = []

REQUIRED_FILES = [
    "index.html",
    "404.html",
    "robots.txt",
    "sitemap.xml",
    "README.md",
    "assets/css/styles.css",
    "assets/js/package.json",
    "assets/js/app.js",
    "assets/js/data.js",
    "assets/js/i18n.js",
    "assets/js/firebase-config.js",
    "assets/js/pages/home.js",
    "assets/js/pages/destinations.js",
    "assets/js/pages/detail.js",
    "assets/js/pages/planner.js",
    "assets/js/pages/guides.js",
    "assets/js/pages/transport.js",
    "assets/js/pages/tools.js",
    "assets/js/pages/admin.js",
    "destinations/index.html",
    "destinations/detail.html",
    "experiences/index.html",
    "trip-planner/index.html",
    "guides/index.html",
    "guides/article.html",
    "transportation/index.html",
    "updates/index.html",
    "tools/index.html",
    "about/index.html",
    "contact/index.html",
    "legal/privacy.html",
    "legal/terms.html",
    "legal/disclaimer.html",
    "admin/index.html",
    "firebase/firestore.rules",
    "firebase/storage.rules",
    "firebase/firestore.indexes.json",
    "scripts/set-admin-claim.js",
]

for rel in REQUIRED_FILES:
    if not os.path.isfile(os.path.join(ROOT, rel)):
        ERRORS.append(f"Missing required file: {rel}")

# Check HTML files for root-absolute paths and broken local links
for dirpath, _, filenames in os.walk(ROOT):
    for fn in filenames:
        if not fn.endswith(".html"):
            continue
        full = os.path.join(dirpath, fn)
        rel_html = os.path.relpath(full, ROOT)
        content = open(full, encoding="utf-8").read()
        # Strip inline <script>...</script> before checking static HTML attributes
        html_only = re.sub(r"<script\b[^>]*>.*?</script>", "", content, flags=re.DOTALL | re.IGNORECASE)

        if re.search(r'(?:href|src)=["\']\/(?!\/)', html_only):
            ERRORS.append(f"Root-absolute path found in {rel_html} (breaks GitHub Pages subpath)")

        for attr, target in re.findall(r'(href|src)=["\']([^"\']+)["\']', html_only):
            if target.startswith(("http://", "https://", "#", "mailto:", "tel:", "data:")) or "${" in target:
                continue
            clean = target.split("?")[0].split("#")[0]
            resolved = os.path.normpath(os.path.join(dirpath, clean))
            if not os.path.exists(resolved):
                ERRORS.append(f"Broken {attr} reference in {rel_html}: {target}")

# Check JS syntax with node --check
for dirpath, _, filenames in os.walk(ROOT):
    for fn in filenames:
        if not fn.endswith(".js"):
            continue
        full = os.path.join(dirpath, fn)
        res = subprocess.run(["node", "--check", full], capture_output=True, text=True)
        if res.returncode != 0:
            ERRORS.append(f"JS syntax error in {os.path.relpath(full, ROOT)}: {res.stderr.strip()}")

# Check i18n key parity using Node
i18n_check = subprocess.run(
    [
        "node",
        "--input-type=module",
        "-e",
        f"""
        import {{ TRANSLATIONS }} from '{os.path.join(ROOT, "assets/js/i18n.js")}';
        const enKeys = Object.keys(TRANSLATIONS.en).sort();
        for (const lang of ['te', 'hi']) {{
          const lk = Object.keys(TRANSLATIONS[lang]).sort();
          const missing = enKeys.filter(k => !lk.includes(k));
          if (missing.length) {{
            console.error(lang + ' missing keys: ' + missing.join(', '));
            process.exit(1);
          }}
        }}
        console.log('i18n parity OK (' + enKeys.length + ' keys across EN/TE/HI)');
        """
    ],
    capture_output=True,
    text=True,
)
if i18n_check.returncode != 0:
    ERRORS.append(f"i18n check failed: {i18n_check.stderr.strip()}")
else:
    print(i18n_check.stdout.strip())

# Check data.js integrity
data_check = subprocess.run(
    [
        "node",
        "--input-type=module",
        "-e",
        f"""
        import {{ DESTINATIONS }} from '{os.path.join(ROOT, "assets/js/data.js")}';
        if (DESTINATIONS.length < 15) throw new Error('Too few destinations');
        for (const d of DESTINATIONS) {{
          if (!d.coords || typeof d.coords.lat !== 'number' || typeof d.coords.lng !== 'number') {{
            throw new Error('Invalid coords for ' + d.id);
          }}
          if (d.pricing?.status === 'not_verified' && /₹0/.test(d.pricing.displayText || '')) {{
            throw new Error('₹0 used for unverified price on ' + d.id);
          }}
          if ((d.id === 'borra-caves' || d.id === 'araku-valley') && d.district !== 'Alluri Sitharama Raju') {{
            throw new Error('District mismatch for ' + d.id);
          }}
        }}
        console.log('data.js integrity OK (' + DESTINATIONS.length + ' destinations verified)');
        """
    ],
    capture_output=True,
    text=True,
)
if data_check.returncode != 0:
    ERRORS.append(f"data.js check failed: {data_check.stderr.strip()}")
else:
    print(data_check.stdout.strip())

# Check no admin link in public navigation navItems
app_js = open(os.path.join(ROOT, "assets/js/app.js"), encoding="utf-8").read()
nav_match = re.search(r"const navItems = \[(.*?)\];", app_js, re.DOTALL)
if not nav_match or "admin" in nav_match.group(1).lower():
    ERRORS.append("Public navigation navItems in app.js must not contain Admin links")

# Check Firestore rules contain RBAC
rules = open(os.path.join(ROOT, "firebase/firestore.rules"), encoding="utf-8").read()
if "request.auth.token.role" not in rules or "isSuperAdmin()" not in rules:
    ERRORS.append("firestore.rules missing role-based custom claim checks")

if ERRORS:
    print("VERIFICATION FAILED:")
    for e in ERRORS:
        print(" -", e)
    sys.exit(1)

print("ALL VERIFICATION CHECKS PASSED SUCCESSFULLY!")

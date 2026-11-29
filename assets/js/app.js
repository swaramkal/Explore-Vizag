/**
 * Explore Vizag — Core Shared Application Module
 * Handles relative-path navigation (GitHub Pages subpath safe),
 * multilingual rendering, Firestore + static data loading, and UI utilities.
 */

import { DESTINATIONS, INITIAL_BLOGS, INITIAL_UPDATES, CATEGORIES, GEO_GROUPS } from "./data.js";
import { getFirebaseServices } from "./firebase-config.js";
import { getLang, setLang, t } from "./i18n.js";

/**
 * Computes relative prefix to site root based on current depth.
 * Works both on GitHub Pages (/Explore-Vizag/) and local/subpath servers.
 */
export function getRootPrefix() {
  const bodyPrefix = document.body.getAttribute("data-root");
  if (bodyPrefix !== null) return bodyPrefix;
  return "./";
}

export function resolvePath(relPath) {
  const prefix = getRootPrefix();
  return prefix + relPath.replace(/^\.?\//, "");
}

export function showToast(message) {
  let toast = document.getElementById("ev-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "ev-toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.__evToastTimer);
  window.__evToastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

export function formatPriceBadge(pricing) {
  if (!pricing || pricing.status === "not_verified") {
    return `<span class="pill pill-unverified">${t("priceNotVerified")}</span>`;
  }
  if (pricing.status === "free") {
    return `<span class="pill pill-free">${t("priceFree")}</span>`;
  }
  return `<span class="pill pill-verified">${escapeHtml(pricing.displayText || "Verified tariff")}</span>`;
}

export function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function getCategoryLabel(catId) {
  const lang = getLang();
  const cat = CATEGORIES.find((c) => c.id === catId);
  if (!cat) return catId;
  return cat[lang] || cat.en;
}

export function getGeoGroupLabel(groupId) {
  const lang = getLang();
  const grp = GEO_GROUPS.find((g) => g.id === groupId);
  if (!grp) return groupId;
  return grp[lang] || grp.en;
}

/**
 * Renders shared header & footer into #site-header and #site-footer.
 * Note: Admin Login is intentionally omitted from public navigation.
 */
export function initLayout(activeNav = "home") {
  document.documentElement.lang = getLang();
  const headerEl = document.getElementById("site-header");
  const footerEl = document.getElementById("site-footer");

  const navItems = [
    { id: "home", key: "navHome", href: "index.html" },
    { id: "destinations", key: "navDestinations", href: "destinations/index.html" },
    { id: "experiences", key: "navExperiences", href: "experiences/index.html" },
    { id: "planner", key: "navPlanner", href: "trip-planner/index.html" },
    { id: "guides", key: "navGuides", href: "guides/index.html" },
    { id: "transport", key: "navTransport", href: "transportation/index.html" },
    { id: "about", key: "navAbout", href: "about/index.html" },
    { id: "contact", key: "navContact", href: "contact/index.html" }
  ];

  const currentLang = getLang();

  if (headerEl) {
    headerEl.innerHTML = `
      <a class="skip-link" href="#main-content">Skip to main content</a>
      <header class="site-header">
        <div class="container header-inner">
          <a class="brand" href="${resolvePath("index.html")}">
            <span class="brand-mark" aria-hidden="true">EV</span>
            <span class="brand-text">
              <span class="brand-name">${t("brandName")}</span>
              <span class="brand-sub">Visakhapatnam, India</span>
            </span>
          </a>

          <nav class="main-nav" aria-label="Main navigation">
            ${navItems
              .map(
                (item) =>
                  `<a href="${resolvePath(item.href)}" class="${activeNav === item.id ? "active" : ""}">${t(item.key)}</a>`
              )
              .join("")}
          </nav>

          <div class="header-actions">
            <label for="ev-lang-select" class="sr-only">Language</label>
            <select id="ev-lang-select" class="lang-select" aria-label="Language selector">
              <option value="en" ${currentLang === "en" ? "selected" : ""}>English</option>
              <option value="te" ${currentLang === "te" ? "selected" : ""}>తెలుగు</option>
              <option value="hi" ${currentLang === "hi" ? "selected" : ""}>हिन्दी</option>
            </select>
            <button id="ev-menu-toggle" class="menu-toggle" aria-expanded="false" aria-controls="ev-mobile-drawer" aria-label="Toggle menu">
              ☰
            </button>
          </div>
        </div>
        <nav id="ev-mobile-drawer" class="mobile-drawer" aria-label="Mobile navigation">
          ${navItems
            .map(
              (item) =>
                `<a href="${resolvePath(item.href)}" class="${activeNav === item.id ? "active" : ""}">${t(item.key)}</a>`
            )
            .join("")}
        </nav>
      </header>
    `;

    const langSelect = document.getElementById("ev-lang-select");
    langSelect.addEventListener("change", (e) => {
      setLang(e.target.value);
      window.location.reload();
    });

    const menuBtn = document.getElementById("ev-menu-toggle");
    const drawer = document.getElementById("ev-mobile-drawer");
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  if (footerEl) {
    footerEl.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <h3 class="footer-heading">${t("footerAboutTitle")}</h3>
              <p style="font-size:0.88rem;line-height:1.6;">${t("footerAboutText")}</p>
            </div>
            <div>
              <h3 class="footer-heading">${t("footerImportantLinks")}</h3>
              <ul class="footer-links">
                <li><a href="${resolvePath("destinations/index.html")}">${t("navDestinations")}</a></li>
                <li><a href="${resolvePath("trip-planner/index.html")}">${t("navPlanner")}</a></li>
                <li><a href="${resolvePath("guides/index.html")}">${t("navGuides")}</a></li>
                <li><a href="${resolvePath("transportation/index.html")}">${t("navTransport")}</a></li>
                <li><a href="${resolvePath("updates/index.html")}">${t("navUpdates")}</a></li>
                <li><a href="${resolvePath("tools/index.html")}">${t("navTools")}</a></li>
              </ul>
            </div>
            <div>
              <h3 class="footer-heading">${t("footerLegal")}</h3>
              <ul class="footer-links">
                <li><a href="${resolvePath("about/index.html")}">${t("navAbout")}</a></li>
                <li><a href="${resolvePath("legal/privacy.html")}">${t("footerPrivacy")}</a></li>
                <li><a href="${resolvePath("legal/terms.html")}">${t("footerTerms")}</a></li>
                <li><a href="${resolvePath("legal/disclaimer.html")}">${t("footerDisclaimer")}</a></li>
              </ul>
            </div>
            <div>
              <h3 class="footer-heading">${t("footerContact")}</h3>
              <ul class="footer-links">
                <li><a href="${resolvePath("contact/index.html")}">${t("navContact")}</a></li>
                <li><span>Visakhapatnam, Andhra Pradesh, India</span></li>
                <li><a href="https://swaramkal.github.io/Explore-Vizag/" target="_blank" rel="noopener">swaramkal.github.io/Explore-Vizag</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} ${t("footerRights")}</span>
            <span>Independent Platform · English / తెలుగు / हिन्दी</span>
          </div>
        </div>
      </footer>
    `;
  }
}

/**
 * Loads published destinations from Firestore if configured, merged with verified baseline.
 */
export async function loadDestinations() {
  try {
    const fb = await getFirebaseServices();
    if (!fb.configured) return DESTINATIONS;
    const { collection, query, where, getDocs } = fb.firestoreMod;
    const q = query(collection(fb.db, "destinations"), where("status", "==", "published"));
    const snap = await getDocs(q);
    if (snap.empty) return DESTINATIONS;
    const remote = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    return remote;
  } catch {
    return DESTINATIONS;
  }
}

export async function loadBlogs() {
  try {
    const fb = await getFirebaseServices();
    if (!fb.configured) return INITIAL_BLOGS;
    const { collection, query, where, getDocs } = fb.firestoreMod;
    const q = query(collection(fb.db, "blogs"), where("status", "==", "published"));
    const snap = await getDocs(q);
    if (snap.empty) return INITIAL_BLOGS;
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch {
    return INITIAL_BLOGS;
  }
}

export async function loadTravelUpdates() {
  try {
    const fb = await getFirebaseServices();
    if (!fb.configured) return INITIAL_UPDATES;
    const { collection, getDocs } = fb.firestoreMod;
    const snap = await getDocs(collection(fb.db, "travelUpdates"));
    if (snap.empty) return INITIAL_UPDATES;
    return snap.docs.map((d) => ({ id: d.id, ...d.data() })).filter((u) => u.validityStatus !== "archived");
  } catch {
    return INITIAL_UPDATES;
  }
}

export function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

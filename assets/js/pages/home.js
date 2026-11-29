import {
  initLayout,
  loadDestinations,
  loadBlogs,
  loadTravelUpdates,
  formatPriceBadge,
  getCategoryLabel,
  getGeoGroupLabel,
  escapeHtml
} from "../app.js";
import { CATEGORIES, GEO_GROUPS } from "../data.js";
import { t, getLocalizedField } from "../i18n.js";

initLayout("home");

document.querySelectorAll("[data-i18n]").forEach((el) => {
  const key = el.getAttribute("data-i18n");
  if (key) el.textContent = t(key);
});
const searchInput = document.getElementById("hero-search-input");
if (searchInput) searchInput.placeholder = t("heroSearchPlaceholder");

document.getElementById("hero-search-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = searchInput.value.trim();
  window.location.href = `./destinations/index.html${q ? `?q=${encodeURIComponent(q)}` : ""}`;
});

async function renderHome() {
  const [destinations, blogs, updates] = await Promise.all([
    loadDestinations(),
    loadBlogs(),
    loadTravelUpdates()
  ]);

  // Featured destinations (up to 6)
  const featured = destinations.filter((d) => d.featured).slice(0, 6);
  const featGrid = document.getElementById("featured-grid");
  featGrid.innerHTML = featured
    .map((d) => {
      const nameObj = getLocalizedField(d, "name");
      const descObj = getLocalizedField(d, "shortDesc");
      return `
        <article class="card">
          <div class="card-media">
            <img src="./${escapeHtml(d.image)}" alt="${escapeHtml(nameObj.text)}" loading="lazy" />
            <span class="card-badge">${escapeHtml(getCategoryLabel(d.category))}</span>
          </div>
          <div class="card-body">
            <div class="card-meta">${escapeHtml(d.locationLabel)}</div>
            <h3 class="card-title">${escapeHtml(nameObj.text)}</h3>
            <p class="card-text">${escapeHtml(descObj.text)}</p>
            <div class="card-footer">
              ${formatPriceBadge(d.pricing)}
              <a class="btn btn-primary btn-sm" href="./destinations/detail.html?id=${encodeURIComponent(d.id)}">${t("btnViewDetails")}</a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  // Categories
  const catGrid = document.getElementById("category-grid");
  catGrid.innerHTML = CATEGORIES.map((cat) => {
    const count = destinations.filter((d) => d.category === cat.id).length;
    return `
      <a class="category-tile" href="./destinations/index.html?category=${encodeURIComponent(cat.id)}">
        <span class="category-icon" aria-hidden="true">${cat.icon}</span>
        <span class="category-name">${escapeHtml(getCategoryLabel(cat.id))}</span>
        <span class="category-count">${count} ${count === 1 ? "place" : "places"}</span>
      </a>
    `;
  }).join("");

  // Geographical Groups
  const geoGrid = document.getElementById("geo-groups-grid");
  geoGrid.innerHTML = GEO_GROUPS.map((grp) => {
    const items = destinations.filter((d) => d.geoGroup === grp.id);
    const previewList = items
      .slice(0, 4)
      .map(
        (d) =>
          `<li><a href="./destinations/detail.html?id=${encodeURIComponent(d.id)}">${escapeHtml(getLocalizedField(d, "name").text)}</a> <span style="color:var(--ink-500);font-size:0.82rem;">(${escapeHtml(d.district)})</span></li>`
      )
      .join("");
    return `
      <div class="info-box" style="margin-bottom:0;">
        <span class="pill pill-verified" style="margin-bottom:0.65rem;">Group ${grp.code}</span>
        <h3 style="font-size:1.2rem;margin-bottom:0.5rem;">${escapeHtml(getGeoGroupLabel(grp.id))}</h3>
        <ul style="padding-left:1.1rem;margin:0 0 1rem;font-size:0.9rem;">${previewList}</ul>
        <a class="btn btn-outline btn-sm" href="./destinations/index.html?geo=${encodeURIComponent(grp.id)}">Browse ${items.length} Destinations</a>
      </div>
    `;
  }).join("");

  // Travel Guides
  const guidesGrid = document.getElementById("guides-grid");
  guidesGrid.innerHTML = blogs
    .slice(0, 3)
    .map((b) => {
      const titleObj = getLocalizedField(b, "title");
      const excerptObj = getLocalizedField(b, "excerpt");
      return `
        <article class="card">
          <div class="card-media">
            <img src="./${escapeHtml(b.image)}" alt="${escapeHtml(titleObj.text)}" loading="lazy" />
            <span class="card-badge">${escapeHtml(b.category)}</span>
          </div>
          <div class="card-body">
            <div class="card-meta">${escapeHtml(b.publishedAt)} · ${escapeHtml(b.author)}</div>
            <h3 class="card-title">${escapeHtml(titleObj.text)}</h3>
            <p class="card-text">${escapeHtml(excerptObj.text)}</p>
            <div class="card-footer">
              <a class="btn btn-outline btn-sm" href="./guides/article.html?id=${encodeURIComponent(b.id)}">Read Guide</a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  // Travel Updates
  const updatesGrid = document.getElementById("updates-grid");
  updatesGrid.innerHTML = updates
    .slice(0, 3)
    .map(
      (u) => `
      <article class="info-box" style="margin-bottom:0;">
        <span class="pill pill-verified" style="margin-bottom:0.5rem;">${escapeHtml(u.validityStatus)}</span>
        <h3 style="font-size:1.08rem;margin-bottom:0.4rem;">${escapeHtml(u.title)}</h3>
        <p style="font-size:0.88rem;color:var(--ink-700);margin:0 0 0.75rem;">${escapeHtml(u.description)}</p>
        <div style="font-size:0.78rem;color:var(--ink-500);">Source: ${escapeHtml(u.source)} · Updated ${escapeHtml(u.updatedAt)}</div>
      </article>
    `
    )
    .join("");
}

renderHome();

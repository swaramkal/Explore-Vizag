import {
  initLayout,
  loadDestinations,
  formatPriceBadge,
  getCategoryLabel,
  getGeoGroupLabel,
  escapeHtml,
  haversineKm,
  showToast
} from "../app.js";
import { CATEGORIES, GEO_GROUPS } from "../data.js";
import { t, getLocalizedField } from "../i18n.js";

initLayout("destinations");

const searchEl = document.getElementById("filter-search");
const catEl = document.getElementById("filter-category");
const geoEl = document.getElementById("filter-geo");
const sortEl = document.getElementById("filter-sort");
const containerEl = document.getElementById("directory-container");
const summaryEl = document.getElementById("results-summary");

CATEGORIES.forEach((c) => {
  const opt = document.createElement("option");
  opt.value = c.id;
  opt.textContent = getCategoryLabel(c.id);
  catEl.appendChild(opt);
});

GEO_GROUPS.forEach((g) => {
  const opt = document.createElement("option");
  opt.value = g.id;
  opt.textContent = `Group ${g.code}: ${getGeoGroupLabel(g.id)}`;
  geoEl.appendChild(opt);
});

const params = new URLSearchParams(window.location.search);
if (params.get("q")) searchEl.value = params.get("q");
if (params.get("category")) catEl.value = params.get("category");
if (params.get("geo")) geoEl.value = params.get("geo");

let allDestinations = [];
let userCoords = { lat: 17.7231, lng: 83.3013 }; // Default: Visakhapatnam RTC Complex reference
let usingDeviceLocation = false;
let mapInstance = null;
let markerLayer = null;

function renderCard(d) {
  const nameObj = getLocalizedField(d, "name");
  const descObj = getLocalizedField(d, "shortDesc");
  const distKm = haversineKm(userCoords.lat, userCoords.lng, d.coords.lat, d.coords.lng).toFixed(1);
  return `
    <article class="card">
      <div class="card-media">
        <img src="../${escapeHtml(d.image)}" alt="${escapeHtml(nameObj.text)}" loading="lazy" />
        <span class="card-badge">${escapeHtml(getCategoryLabel(d.category))}</span>
      </div>
      <div class="card-body">
        <div class="card-meta">${escapeHtml(d.locationLabel)} · ${escapeHtml(d.district)} District</div>
        <h3 class="card-title">${escapeHtml(nameObj.text)}</h3>
        <p class="card-text">${escapeHtml(descObj.text)}</p>
        <div style="font-size:0.8rem;color:var(--ink-500);margin-bottom:0.75rem;">
          ~${distKm} km straight-line from ${usingDeviceLocation ? "your location" : "Vizag RTC Complex"}
        </div>
        <div class="card-footer">
          ${formatPriceBadge(d.pricing)}
          <a class="btn btn-primary btn-sm" href="./detail.html?id=${encodeURIComponent(d.id)}">${t("btnViewDetails")}</a>
        </div>
      </div>
    </article>
  `;
}

function updateMap(list) {
  if (!window.L) return;
  if (!mapInstance) {
    mapInstance = L.map("destinations-map").setView([17.76, 83.25], 9);
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
      attribution: "Tiles &copy; Esri",
      maxZoom: 18
    }).addTo(mapInstance);
    markerLayer = L.layerGroup().addTo(mapInstance);
  }
  markerLayer.clearLayers();
  const bounds = [];
  list.forEach((d) => {
    if (!d.coords || typeof d.coords.lat !== "number") return;
    const color =
      d.geoGroup === "visakhapatnam-city"
        ? "#0b2545"
        : d.geoGroup === "visakhapatnam-district"
        ? "#0e7490"
        : "#c2593f";
    const marker = L.circleMarker([d.coords.lat, d.coords.lng], {
      radius: 9,
      fillColor: color,
      color: "#ffffff",
      weight: 2,
      opacity: 1,
      fillOpacity: 0.92
    });
    const gmapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${d.coords.lat},${d.coords.lng}`;
    marker.bindPopup(`
      <strong>${escapeHtml(d.name)}</strong><br/>
      <small>${escapeHtml(d.district)} District</small><br/>
      <div style="margin-top:6px;display:flex;gap:8px;">
        <a href="./detail.html?id=${encodeURIComponent(d.id)}">Details</a> ·
        <a href="${gmapsUrl}" target="_blank" rel="noopener">Directions</a>
      </div>
    `);
    marker.addTo(markerLayer);
    bounds.push([d.coords.lat, d.coords.lng]);
  });
  if (bounds.length > 0) {
    mapInstance.fitBounds(bounds, { padding: [30, 30], maxZoom: 12 });
  }
}

function applyFilters() {
  const q = searchEl.value.trim().toLowerCase();
  const cat = catEl.value;
  const geo = geoEl.value;
  const sort = sortEl.value;

  let filtered = allDestinations.filter((d) => {
    const matchesQ =
      !q ||
      d.name.toLowerCase().includes(q) ||
      d.shortDesc.toLowerCase().includes(q) ||
      d.district.toLowerCase().includes(q) ||
      d.locationLabel.toLowerCase().includes(q);
    const matchesCat = !cat || d.category === cat;
    const matchesGeo = !geo || d.geoGroup === geo;
    return matchesQ && matchesCat && matchesGeo;
  });

  if (sort === "az") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === "za") {
    filtered.sort((a, b) => b.name.localeCompare(a.name));
  } else if (sort === "featured") {
    filtered.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  } else if (sort === "nearby") {
    filtered.sort(
      (a, b) =>
        haversineKm(userCoords.lat, userCoords.lng, a.coords.lat, a.coords.lng) -
        haversineKm(userCoords.lat, userCoords.lng, b.coords.lat, b.coords.lng)
    );
  }

  summaryEl.textContent = `Showing ${filtered.length} of ${allDestinations.length} destinations`;

  if (filtered.length === 0) {
    containerEl.innerHTML = `<div class="callout">No destinations matched your filters. Try clearing or adjusting your search.</div>`;
    updateMap([]);
    return;
  }

  if (sort === "group" && !geo) {
    containerEl.innerHTML = GEO_GROUPS.map((grp) => {
      const items = filtered.filter((d) => d.geoGroup === grp.id);
      if (items.length === 0) return "";
      return `
        <div style="margin-bottom:2.75rem;">
          <h2 style="font-size:1.5rem;margin-bottom:0.35rem;">Group ${grp.code}: ${escapeHtml(getGeoGroupLabel(grp.id))}</h2>
          <p style="color:var(--ink-500);font-size:0.9rem;margin-bottom:1.25rem;">${items.length} ${items.length === 1 ? "destination" : "destinations"}</p>
          <div class="grid-3">${items.map(renderCard).join("")}</div>
        </div>
      `;
    }).join("");
  } else {
    containerEl.innerHTML = `<div class="grid-3">${filtered.map(renderCard).join("")}</div>`;
  }

  updateMap(filtered);
}

searchEl.addEventListener("input", applyFilters);
catEl.addEventListener("change", applyFilters);
geoEl.addEventListener("change", applyFilters);
sortEl.addEventListener("change", applyFilters);

document.getElementById("btn-reset-filters").addEventListener("click", () => {
  searchEl.value = "";
  catEl.value = "";
  geoEl.value = "";
  sortEl.value = "group";
  applyFilters();
});

document.getElementById("btn-find-nearby").addEventListener("click", () => {
  if (!navigator.geolocation) {
    showToast("Geolocation is not supported by your browser.");
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      userCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      usingDeviceLocation = true;
      sortEl.value = "nearby";
      applyFilters();
      showToast("Sorted by distance from your current location.");
    },
    () => {
      showToast("Location permission denied; showing distance from Visakhapatnam RTC Complex.");
    }
  );
});

loadDestinations().then((data) => {
  allDestinations = data;
  applyFilters();
});

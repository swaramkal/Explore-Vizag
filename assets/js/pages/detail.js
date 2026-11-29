import {
  initLayout,
  loadDestinations,
  formatPriceBadge,
  getCategoryLabel,
  getGeoGroupLabel,
  escapeHtml,
  showToast
} from "../app.js";
import { getFirebaseServices } from "../firebase-config.js";
import { t, getLocalizedField, getLang } from "../i18n.js";

initLayout("destinations");

const root = document.getElementById("detail-root");
const params = new URLSearchParams(window.location.search);
const destId = params.get("id");

async function loadApprovedReviews(destinationId) {
  try {
    const fb = await getFirebaseServices();
    if (!fb.configured) return [];
    const { collection, query, where, getDocs } = fb.firestoreMod;
    const q = query(
      collection(fb.db, "reviews"),
      where("destinationId", "==", destinationId),
      where("status", "==", "approved")
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch {
    return [];
  }
}

function addToLocalTrip(dest) {
  try {
    const key = "explore_vizag_trip_v1";
    const raw = localStorage.getItem(key);
    const trip = raw
      ? JSON.parse(raw)
      : { title: "My Visakhapatnam Trip", startDate: "", days: [{ dayNumber: 1, items: [] }] };
    if (!trip.days || trip.days.length === 0) trip.days = [{ dayNumber: 1, items: [] }];
    const exists = trip.days.some((day) => day.items.some((i) => i.id === dest.id));
    if (exists) {
      showToast(`${dest.name} is already in your Trip Planner.`);
      return;
    }
    trip.days[0].items.push({ id: dest.id, name: dest.name, district: dest.district, note: "" });
    localStorage.setItem(key, JSON.stringify(trip));
    showToast(`Added ${dest.name} to Day 1 of your Trip Planner.`);
  } catch {
    showToast("Could not save to local trip planner.");
  }
}

async function initDetail() {
  const destinations = await loadDestinations();
  const dest = destinations.find((d) => d.id === destId) || destinations[0];

  if (!dest) {
    root.innerHTML = `<div class="container section"><div class="callout">Destination not found.</div></div>`;
    return;
  }

  document.title = `${dest.name} — Explore Vizag`;
  const nameObj = getLocalizedField(dest, "name");
  const shortObj = getLocalizedField(dest, "shortDesc");
  const isTranslated = getLang() === "en" || (nameObj.translated && shortObj.translated);
  const gmapsPlaceUrl = `https://www.google.com/maps/search/?api=1&query=${dest.coords.lat},${dest.coords.lng}`;
  const gmapsDirUrl = `https://www.google.com/maps/dir/?api=1&destination=${dest.coords.lat},${dest.coords.lng}`;

  const related = destinations
    .filter((d) => d.id !== dest.id && (d.geoGroup === dest.geoGroup || d.category === dest.category))
    .slice(0, 3);

  const approvedReviews = await loadApprovedReviews(dest.id);

  root.innerHTML = `
    <section class="page-banner">
      <div class="container">
        <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.75rem;">
          <span class="pill pill-verified">${escapeHtml(getCategoryLabel(dest.category))}</span>
          <span class="pill pill-verified">${escapeHtml(dest.district)} District</span>
          <span class="pill pill-verified">${escapeHtml(getGeoGroupLabel(dest.geoGroup))}</span>
        </div>
        <h1>${escapeHtml(nameObj.text)}</h1>
        <p>${escapeHtml(shortObj.text)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${!isTranslated ? `<div class="callout callout-warn">${t("untranslatedNotice")}</div>` : ""}

        <div class="detail-layout">
          <div>
            <div style="border-radius:var(--radius-md);overflow:hidden;margin-bottom:1.5rem;border:1px solid var(--border-subtle);">
              <img src="../${escapeHtml(dest.image)}" alt="${escapeHtml(nameObj.text)}" style="width:100%;max-height:460px;object-fit:cover;" />
            </div>

            <div class="info-box">
              <h2>Overview &amp; Significance</h2>
              <p>${escapeHtml(dest.intro)}</p>
              <p>${escapeHtml(dest.description)}</p>
              <p><strong>Historical &amp; Cultural Significance:</strong> ${escapeHtml(dest.significance)}</p>
            </div>

            <div class="info-box">
              <h2>Entry Price Verification</h2>
              <div style="margin-bottom:0.85rem;">${formatPriceBadge(dest.pricing)}</div>
              <div class="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Ticket Category</th>
                      <th>Amount</th>
                      <th>Verification Status</th>
                      <th>Source &amp; Last Verified</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${
                      dest.pricing?.status === "free"
                        ? `<tr><td>General Admission</td><td>Free entry</td><td>Confirmed Free</td><td><a href="${escapeHtml(dest.pricing.sourceUrl)}" target="_blank" rel="noopener">${escapeHtml(dest.pricing.sourceName)}</a> (${escapeHtml(dest.pricing.lastVerifiedDate)})</td></tr>`
                        : dest.pricing?.status === "verified"
                        ? `
                          <tr><td>Adult</td><td>₹${dest.pricing.adultPrice}</td><td>Verified</td><td><a href="${escapeHtml(dest.pricing.sourceUrl)}" target="_blank" rel="noopener">${escapeHtml(dest.pricing.sourceName)}</a> (${escapeHtml(dest.pricing.lastVerifiedDate)})</td></tr>
                          <tr><td>Child</td><td>${dest.pricing.childPrice !== null ? `₹${dest.pricing.childPrice}` : "Not verified"}</td><td>${dest.pricing.childPrice !== null ? "Verified" : "Not verified"}</td><td>${escapeHtml(dest.pricing.lastVerifiedDate)}</td></tr>
                        `
                        : `<tr><td>General / Ticketed</td><td>Entry price: Not verified</td><td>Unverified</td><td>${escapeHtml(dest.pricing?.sourceName || "Pending verification")} (${escapeHtml(dest.pricing?.lastVerifiedDate || "N/A")})</td></tr>`
                    }
                  </tbody>
                </table>
              </div>
            </div>

            <div class="info-box">
              <h2>Facilities, Accessibility &amp; Guidelines</h2>
              <p><strong>Available Facilities:</strong> ${(dest.facilities || []).map(escapeHtml).join(", ")}</p>
              <p><strong>Accessibility:</strong> ${escapeHtml(dest.accessibility)}</p>
              <p><strong>Activities:</strong> ${(dest.activities || []).map(escapeHtml).join(", ")}</p>
              <p><strong>Visitor Guidelines:</strong> ${(dest.guidelines || []).map(escapeHtml).join(" ")}</p>
            </div>

            <div class="info-box">
              <h2>Visitor Reviews &amp; Contributions</h2>
              <p style="font-size:0.86rem;color:var(--ink-500);">All visitor reviews, photos, and correction suggestions enter a moderation queue before publication.</p>
              <div id="reviews-list" style="margin-bottom:1.5rem;">
                ${
                  approvedReviews.length === 0
                    ? `<p style="color:var(--ink-500);font-size:0.9rem;">No published visitor reviews yet for this destination. Be the first to submit a review for moderation.</p>`
                    : approvedReviews
                        .map(
                          (r) => `
                          <div style="padding:0.85rem 0;border-bottom:1px solid var(--border-subtle);">
                            <strong>${escapeHtml(r.visitorName || "Visitor")}</strong> · <span>${"★".repeat(r.rating)}</span>
                            <p style="margin:0.35rem 0 0;font-size:0.9rem;">${escapeHtml(r.comment)}</p>
                          </div>
                        `
                        )
                        .join("")
                }
              </div>

              <form id="review-form">
                <h3>Submit a Review or Correction</h3>
                <div class="grid-2" style="gap:0.85rem;">
                  <div class="form-group">
                    <label for="rev-name">Your Name</label>
                    <input id="rev-name" type="text" required minlength="2" placeholder="e.g. Ananya R." />
                  </div>
                  <div class="form-group">
                    <label for="rev-rating">Rating (1–5)</label>
                    <select id="rev-rating" required>
                      <option value="5">5 — Excellent</option>
                      <option value="4">4 — Very Good</option>
                      <option value="3">3 — Good</option>
                      <option value="2">2 — Fair</option>
                      <option value="1">1 — Needs Improvement</option>
                    </select>
                  </div>
                </div>
                <div class="form-group">
                  <label for="rev-comment">Review or Information Correction</label>
                  <textarea id="rev-comment" rows="3" required minlength="10" placeholder="Share your experience or suggest a correction to timings/prices..."></textarea>
                </div>
                <div class="form-group">
                  <label for="rev-photo">Optional Destination Photo (JPG/PNG/WebP, max 5 MB)</label>
                  <input id="rev-photo" type="file" accept="image/jpeg,image/png,image/webp" />
                </div>
                <button type="submit" class="btn btn-primary btn-sm">Submit for Moderation</button>
              </form>
            </div>
          </div>

          <aside>
            <div class="info-box">
              <h3>Quick Facts</h3>
              <ul class="info-list">
                <li><span>Location</span><strong>${escapeHtml(dest.locationLabel)}</strong></li>
                <li><span>District</span><strong>${escapeHtml(dest.district)}</strong></li>
                <li><span>Opening Hours</span><strong>${escapeHtml(dest.openingHours)}</strong></li>
                <li><span>Weekly Closing</span><strong>${escapeHtml(dest.weeklyClosing)}</strong></li>
                <li><span>Best Time</span><strong>${escapeHtml(dest.bestTime)}</strong></li>
                <li><span>Distance</span><strong>${escapeHtml(dest.distanceInfo)}</strong></li>
                <li><span>Coordinates</span><strong>${dest.coords.lat.toFixed(4)}, ${dest.coords.lng.toFixed(4)}</strong></li>
              </ul>

              <div style="display:flex;flex-direction:column;gap:0.6rem;margin-top:1.25rem;">
                <button id="btn-add-planner" type="button" class="btn btn-accent">Add to Trip Planner</button>
                <a class="btn btn-teal" href="${gmapsDirUrl}" target="_blank" rel="noopener">Get Directions (Google Maps)</a>
                <a class="btn btn-outline" href="${gmapsPlaceUrl}" target="_blank" rel="noopener">View on Google Maps</a>
                <button id="btn-share-dest" type="button" class="btn btn-outline">Share &amp; QR Code</button>
              </div>
            </div>

            <div class="info-box">
              <h3>Location Map</h3>
              <div id="detail-map" class="map-container" style="height:260px;"></div>
            </div>
          </aside>
        </div>

        ${
          related.length > 0
            ? `
            <div style="margin-top:2.5rem;">
              <h2 style="margin-bottom:1.25rem;">Related Destinations</h2>
              <div class="grid-3">
                ${related
                  .map(
                    (r) => `
                  <article class="card">
                    <div class="card-media"><img src="../${escapeHtml(r.image)}" alt="${escapeHtml(r.name)}" loading="lazy" /></div>
                    <div class="card-body">
                      <div class="card-meta">${escapeHtml(r.district)} District</div>
                      <h3 class="card-title">${escapeHtml(r.name)}</h3>
                      <div class="card-footer">
                        ${formatPriceBadge(r.pricing)}
                        <a class="btn btn-primary btn-sm" href="./detail.html?id=${encodeURIComponent(r.id)}">${t("btnViewDetails")}</a>
                      </div>
                    </div>
                  </article>
                `
                  )
                  .join("")}
              </div>
            </div>
          `
            : ""
        }
      </div>
    </section>
  `;

  if (window.L) {
    const map = L.map("detail-map").setView([dest.coords.lat, dest.coords.lng], 13);
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
      attribution: "Tiles &copy; Esri"
    }).addTo(map);
    L.marker([dest.coords.lat, dest.coords.lng]).addTo(map).bindPopup(escapeHtml(dest.name)).openPopup();
  }

  document.getElementById("btn-add-planner")?.addEventListener("click", () => addToLocalTrip(dest));

  const qrModal = document.getElementById("qr-modal");
  document.getElementById("btn-share-dest")?.addEventListener("click", () => {
    const url = window.location.href;
    const qrWrap = document.getElementById("qr-canvas-wrap");
    qrWrap.innerHTML = `<img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(url)}" alt="QR Code for ${escapeHtml(dest.name)}" width="180" height="180" />`;
    qrModal.classList.add("open");
  });
  document.getElementById("btn-close-qr")?.addEventListener("click", () => qrModal.classList.remove("open"));
  document.getElementById("btn-copy-share")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("Destination link copied!");
    } catch {
      showToast("Copy failed — copy URL from address bar.");
    }
  });

  document.getElementById("review-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const visitorName = document.getElementById("rev-name").value.trim();
    const rating = Number(document.getElementById("rev-rating").value);
    const comment = document.getElementById("rev-comment").value.trim();
    const photoFile = document.getElementById("rev-photo").files[0];

    const fb = await getFirebaseServices();
    if (!fb.configured) {
      showToast("Firebase is not yet connected. Configure firebase-config.js to submit reviews to the moderation queue.");
      return;
    }

    try {
      const { collection, addDoc, serverTimestamp } = fb.firestoreMod;
      await addDoc(collection(fb.db, "reviews"), {
        destinationId: dest.id,
        destinationName: dest.name,
        visitorName,
        rating,
        comment,
        status: "pending",
        createdAt: serverTimestamp()
      });

      if (photoFile) {
        const { ref, uploadBytes, getDownloadURL } = fb.storageMod;
        const storageRef = ref(fb.storage, `visitor-submissions/${dest.id}/${Date.now()}_${photoFile.name}`);
        await uploadBytes(storageRef, photoFile);
        const imageUrl = await getDownloadURL(storageRef);
        await addDoc(collection(fb.db, "photoSubmissions"), {
          destinationId: dest.id,
          destinationName: dest.name,
          visitorName,
          imageUrl,
          status: "pending",
          createdAt: serverTimestamp()
        });
      }

      e.target.reset();
      showToast("Thank you! Your submission has been sent to the moderation queue.");
    } catch (err) {
      showToast("Submission failed: " + (err.message || "Unknown error"));
    }
  });
}

initDetail();

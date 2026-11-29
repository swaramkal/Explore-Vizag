import { initLayout, loadDestinations, escapeHtml, showToast } from "../app.js";

initLayout("planner");

const STORAGE_KEY = "explore_vizag_trip_v1";
const titleEl = document.getElementById("trip-title");
const dateEl = document.getElementById("trip-start-date");
const durEl = document.getElementById("trip-duration");
const daysContainer = document.getElementById("days-container");
const pickerDayEl = document.getElementById("picker-day");
const pickerSearchEl = document.getElementById("picker-search");
const pickerListEl = document.getElementById("picker-list");

let allDestinations = [];
let trip = {
  title: "My Visakhapatnam Trip",
  startDate: "",
  days: [
    { dayNumber: 1, items: [] },
    { dayNumber: 2, items: [] }
  ]
};

function loadTripState() {
  const params = new URLSearchParams(window.location.search);
  const shared = params.get("plan");
  if (shared) {
    try {
      const decoded = JSON.parse(decodeURIComponent(escape(atob(shared))));
      if (decoded && Array.isArray(decoded.days)) {
        trip = decoded;
        saveTripState();
        showToast("Loaded shared itinerary into your planner.");
        return;
      }
    } catch {
      // fall back to localStorage
    }
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.days) && parsed.days.length > 0) {
        trip = parsed;
      }
    }
  } catch {
    // ignore
  }
}

function saveTripState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trip));
  } catch {
    // ignore
  }
}

function syncHeaderInputs() {
  titleEl.value = trip.title || "";
  dateEl.value = trip.startDate || "";
  durEl.value = trip.days.length;
}

function renderPicker() {
  pickerDayEl.innerHTML = trip.days
    .map((d, idx) => `<option value="${idx}">Day ${d.dayNumber}</option>`)
    .join("");

  const q = pickerSearchEl.value.trim().toLowerCase();
  const filtered = allDestinations.filter(
    (d) => !q || d.name.toLowerCase().includes(q) || d.district.toLowerCase().includes(q)
  );

  pickerListEl.innerHTML = filtered
    .map(
      (d) => `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;padding:0.55rem 0.7rem;border:1px solid var(--border-subtle);border-radius:var(--radius-sm);">
        <div>
          <div style="font-size:0.88rem;font-weight:600;color:var(--navy-900);">${escapeHtml(d.name)}</div>
          <div style="font-size:0.75rem;color:var(--ink-500);">${escapeHtml(d.district)} District</div>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-add-dest="${escapeHtml(d.id)}">Add</button>
      </div>
    `
    )
    .join("");
}

function renderDays() {
  daysContainer.innerHTML = trip.days
    .map((day, dIdx) => {
      const itemsHtml =
        day.items.length === 0
          ? `<p style="color:var(--ink-500);font-size:0.9rem;margin:0;">No destinations added to Day ${day.dayNumber} yet. Use the panel to add stops.</p>`
          : day.items
              .map(
                (item, iIdx) => `
              <div style="border:1px solid var(--border-subtle);border-radius:var(--radius-sm);padding:0.85rem;margin-bottom:0.75rem;background:var(--sand-50);">
                <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.5rem;margin-bottom:0.5rem;">
                  <div>
                    <strong>${iIdx + 1}. ${escapeHtml(item.name)}</strong>
                    <span style="font-size:0.8rem;color:var(--ink-500);">(${escapeHtml(item.district || "")})</span>
                  </div>
                  <div style="display:flex;gap:0.35rem;">
                    <button type="button" class="btn btn-outline btn-sm" data-move-up="${dIdx}:${iIdx}" ${iIdx === 0 ? "disabled" : ""} aria-label="Move up">↑</button>
                    <button type="button" class="btn btn-outline btn-sm" data-move-down="${dIdx}:${iIdx}" ${iIdx === day.items.length - 1 ? "disabled" : ""} aria-label="Move down">↓</button>
                    <button type="button" class="btn btn-outline btn-sm" data-remove-item="${dIdx}:${iIdx}">Remove</button>
                  </div>
                </div>
                <label class="sr-only" for="note-${dIdx}-${iIdx}">Personal note</label>
                <input id="note-${dIdx}-${iIdx}" type="text" data-note-input="${dIdx}:${iIdx}" value="${escapeHtml(item.note || "")}" placeholder="Add personal notes (e.g., sunrise visit, carry water)..." />
              </div>
            `
              )
              .join("");

      return `
        <div class="info-box">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;margin-bottom:1rem;">
            <h3 style="margin:0;">Day ${day.dayNumber}</h3>
            ${
              trip.days.length > 1
                ? `<button type="button" class="btn btn-outline btn-sm" data-remove-day="${dIdx}">Remove Day</button>`
                : ""
            }
          </div>
          ${itemsHtml}
        </div>
      `;
    })
    .join("");
}

function fullRender() {
  syncHeaderInputs();
  renderPicker();
  renderDays();
  saveTripState();
}

titleEl.addEventListener("input", () => {
  trip.title = titleEl.value;
  saveTripState();
});
dateEl.addEventListener("input", () => {
  trip.startDate = dateEl.value;
  saveTripState();
});
durEl.addEventListener("change", () => {
  const target = Math.max(1, Math.min(14, Number(durEl.value) || 1));
  while (trip.days.length < target) {
    trip.days.push({ dayNumber: trip.days.length + 1, items: [] });
  }
  while (trip.days.length > target) {
    trip.days.pop();
  }
  fullRender();
});

document.getElementById("btn-add-day").addEventListener("click", () => {
  if (trip.days.length >= 14) return;
  trip.days.push({ dayNumber: trip.days.length + 1, items: [] });
  fullRender();
});

document.getElementById("btn-clear-trip").addEventListener("click", () => {
  trip = {
    title: "My Visakhapatnam Trip",
    startDate: "",
    days: [
      { dayNumber: 1, items: [] },
      { dayNumber: 2, items: [] }
    ]
  };
  fullRender();
  showToast("Trip planner reset.");
});

document.getElementById("btn-print-trip").addEventListener("click", () => window.print());

document.getElementById("btn-export-json").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(trip, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${(trip.title || "explore-vizag-trip").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.json`;
  a.click();
});

document.getElementById("btn-share-trip").addEventListener("click", async () => {
  try {
    const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(trip))));
    const url = `${window.location.origin}${window.location.pathname}?plan=${encodeURIComponent(encoded)}`;
    await navigator.clipboard.writeText(url);
    showToast("Shareable itinerary link copied to clipboard!");
  } catch {
    showToast("Could not copy link automatically.");
  }
});

pickerSearchEl.addEventListener("input", renderPicker);

pickerListEl.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-add-dest]");
  if (!btn) return;
  const id = btn.getAttribute("data-add-dest");
  const dest = allDestinations.find((d) => d.id === id);
  const dIdx = Number(pickerDayEl.value) || 0;
  if (!dest || !trip.days[dIdx]) return;
  trip.days[dIdx].items.push({ id: dest.id, name: dest.name, district: dest.district, note: "" });
  fullRender();
  showToast(`Added ${dest.name} to Day ${trip.days[dIdx].dayNumber}.`);
});

daysContainer.addEventListener("click", (e) => {
  const upBtn = e.target.closest("[data-move-up]");
  if (upBtn) {
    const [dIdx, iIdx] = upBtn.getAttribute("data-move-up").split(":").map(Number);
    const arr = trip.days[dIdx].items;
    if (iIdx > 0) [arr[iIdx - 1], arr[iIdx]] = [arr[iIdx], arr[iIdx - 1]];
    fullRender();
    return;
  }
  const downBtn = e.target.closest("[data-move-down]");
  if (downBtn) {
    const [dIdx, iIdx] = downBtn.getAttribute("data-move-down").split(":").map(Number);
    const arr = trip.days[dIdx].items;
    if (iIdx < arr.length - 1) [arr[iIdx + 1], arr[iIdx]] = [arr[iIdx], arr[iIdx + 1]];
    fullRender();
    return;
  }
  const remBtn = e.target.closest("[data-remove-item]");
  if (remBtn) {
    const [dIdx, iIdx] = remBtn.getAttribute("data-remove-item").split(":").map(Number);
    trip.days[dIdx].items.splice(iIdx, 1);
    fullRender();
    return;
  }
  const remDayBtn = e.target.closest("[data-remove-day]");
  if (remDayBtn) {
    const dIdx = Number(remDayBtn.getAttribute("data-remove-day"));
    trip.days.splice(dIdx, 1);
    trip.days.forEach((d, idx) => (d.dayNumber = idx + 1));
    fullRender();
  }
});

daysContainer.addEventListener("input", (e) => {
  const inp = e.target.closest("[data-note-input]");
  if (!inp) return;
  const [dIdx, iIdx] = inp.getAttribute("data-note-input").split(":").map(Number);
  if (trip.days[dIdx]?.items[iIdx]) {
    trip.days[dIdx].items[iIdx].note = inp.value;
    saveTripState();
  }
});

loadDestinations().then((data) => {
  allDestinations = data;
  loadTripState();
  fullRender();
});

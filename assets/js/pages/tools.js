import { initLayout, loadDestinations, haversineKm, escapeHtml } from "../app.js";
import { OFFICIAL_CONTACTS, FAQS } from "../data.js";

initLayout("tools");

const fromEl = document.getElementById("dist-from");
const toEl = document.getElementById("dist-to");
const qrSelectEl = document.getElementById("qr-dest-select");
const qrOutputEl = document.getElementById("qr-output");

let destinations = [];

function renderQr() {
  const id = qrSelectEl.value;
  if (!id) return;
  const pageUrl = `${window.location.origin}${window.location.pathname.replace(/tools\/index\.html$/, "")}destinations/detail.html?id=${encodeURIComponent(id)}`;
  qrOutputEl.innerHTML = `
    <img src="https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(pageUrl)}" alt="QR Code" width="140" height="140" style="border:1px solid var(--border-subtle);border-radius:var(--radius-sm);" />
    <div style="font-size:0.85rem;">
      <a href="../destinations/detail.html?id=${encodeURIComponent(id)}" style="font-weight:600;">Open Destination Page →</a>
    </div>
  `;
}

loadDestinations().then((list) => {
  destinations = list;
  list.forEach((d, idx) => {
    const o1 = new Option(d.name, d.id);
    const o2 = new Option(d.name, d.id);
    const o3 = new Option(d.name, d.id);
    fromEl.appendChild(o1);
    toEl.appendChild(o2);
    qrSelectEl.appendChild(o3);
    if (idx === 1) toEl.selectedIndex = 1;
  });
  renderQr();
});

qrSelectEl.addEventListener("change", renderQr);

document.getElementById("btn-calc-dist").addEventListener("click", () => {
  const d1 = destinations.find((d) => d.id === fromEl.value);
  const d2 = destinations.find((d) => d.id === toEl.value);
  if (!d1 || !d2) return;
  const straight = haversineKm(d1.coords.lat, d1.coords.lng, d2.coords.lat, d2.coords.lng);
  const estRoad = straight * 1.35;
  document.getElementById("dist-result").innerHTML = `
    <div class="callout">
      <strong>Estimated Distance:</strong> ~${estRoad.toFixed(1)} km by road (estimate) · ${straight.toFixed(1)} km straight-line.<br/>
      <small>Note: Road distance and travel time are rough estimates and vary by ghat/city traffic.</small>
    </div>
  `;
});

document.getElementById("btn-calc-budget").addEventListener("click", () => {
  const days = Math.max(1, Number(document.getElementById("bud-days").value) || 1);
  const people = Math.max(1, Number(document.getElementById("bud-people").value) || 1);
  const stay = Math.max(0, Number(document.getElementById("bud-stay").value) || 0);
  const food = Math.max(0, Number(document.getElementById("bud-food").value) || 0);
  const transport = Math.max(0, Number(document.getElementById("bud-transport").value) || 0);
  const misc = Math.max(0, Number(document.getElementById("bud-misc").value) || 0);

  const total = days * stay + days * people * food + days * transport + misc;
  document.getElementById("budget-result").innerHTML = `
    <div class="callout">
      <strong>Estimated Total Trip Budget: ₹${total.toLocaleString("en-IN")}</strong> (₹${Math.round(total / people).toLocaleString("en-IN")} per person)<br/>
      <small>This is a user-input planning estimate, not a guaranteed price.</small>
    </div>
  `;
});

const CHECK_KEY = "explore_vizag_checklist_v1";
const defaultChecklist = [
  { text: "Government photo ID", done: false },
  { text: "Sunscreen, sunglasses & cap for beaches", done: false },
  { text: "Warm jacket (for Araku / Lambasingi winter mornings)", done: false },
  { text: "Reusable water bottle & sturdy walking shoes", done: false },
  { text: "Verify museum Monday/Friday closing schedules", done: false }
];

let checklist = defaultChecklist;
try {
  const saved = localStorage.getItem(CHECK_KEY);
  if (saved) checklist = JSON.parse(saved);
} catch {
  // ignore
}

const checkContainer = document.getElementById("checklist-items");
function renderChecklist() {
  try {
    localStorage.setItem(CHECK_KEY, JSON.stringify(checklist));
  } catch {
    // ignore
  }
  checkContainer.innerHTML = checklist
    .map(
      (item, idx) => `
      <label style="display:flex;align-items:center;gap:0.5rem;font-weight:400;cursor:pointer;">
        <input type="checkbox" data-check-idx="${idx}" ${item.done ? "checked" : ""} />
        <span style="${item.done ? "text-decoration:line-through;color:var(--ink-500);" : ""}">${escapeHtml(item.text)}</span>
      </label>
    `
    )
    .join("");
}

checkContainer.addEventListener("change", (e) => {
  const idx = Number(e.target.getAttribute("data-check-idx"));
  if (!Number.isNaN(idx) && checklist[idx]) {
    checklist[idx].done = e.target.checked;
    renderChecklist();
  }
});

document.getElementById("btn-add-check").addEventListener("click", () => {
  const inp = document.getElementById("new-check-item");
  const val = inp.value.trim();
  if (!val) return;
  checklist.push({ text: val, done: false });
  inp.value = "";
  renderChecklist();
});
renderChecklist();

document.getElementById("contacts-list").innerHTML = OFFICIAL_CONTACTS.map(
  (c) => `<li><span>${escapeHtml(c.label)}</span><strong>${escapeHtml(c.value)}</strong></li>`
).join("");

document.getElementById("faq-list").innerHTML = FAQS.map(
  (f) => `
  <details style="padding:0.65rem 0;border-bottom:1px solid var(--border-subtle);">
    <summary style="font-weight:600;cursor:pointer;color:var(--navy-900);">${escapeHtml(f.q)}</summary>
    <p style="margin:0.5rem 0 0;font-size:0.9rem;color:var(--ink-700);">${escapeHtml(f.a)}</p>
  </details>
`
).join("");

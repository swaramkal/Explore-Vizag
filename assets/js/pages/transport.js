import { initLayout, escapeHtml, showToast } from "../app.js";
import { TRANSPORT_PROVIDER } from "../data.js";
import { getFirebaseServices } from "../firebase-config.js";

initLayout("transport");

const vehicleListEl = document.getElementById("vehicle-list");
vehicleListEl.innerHTML = TRANSPORT_PROVIDER.vehicles
  .map(
    (v) => `
    <div style="padding:0.75rem 0;border-bottom:1px solid var(--border-subtle);">
      <strong style="color:var(--navy-900);">${escapeHtml(v.name)}</strong>
      <div style="font-size:0.82rem;color:var(--teal-700);">${escapeHtml(v.capacity)}</div>
      <div style="font-size:0.82rem;color:var(--ink-700);">${escapeHtml(v.bestFor)}</div>
    </div>
  `
  )
  .join("");

document.getElementById("transport-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const statusEl = document.getElementById("transport-status");

  const payload = {
    providerName: TRANSPORT_PROVIDER.name,
    customerName: document.getElementById("tr-name").value.trim(),
    contactPhone: document.getElementById("tr-phone").value.trim(),
    contactEmail: document.getElementById("tr-email").value.trim(),
    passengers: Number(document.getElementById("tr-passengers").value),
    pickupLocation: document.getElementById("tr-pickup").value.trim(),
    destination: document.getElementById("tr-dest").value.trim(),
    travelDate: document.getElementById("tr-date").value,
    returnDate: document.getElementById("tr-return").value || null,
    vehiclePreference: document.getElementById("tr-vehicle").value,
    notes: document.getElementById("tr-notes").value.trim(),
    status: "new"
  };

  const fb = await getFirebaseServices();
  if (!fb.configured) {
    statusEl.innerHTML = `<div class="callout callout-warn">Firebase is not yet connected in <code>assets/js/firebase-config.js</code>. Once configured, your enquiry will be stored in Cloud Firestore for <strong>${escapeHtml(TRANSPORT_PROVIDER.name)}</strong> to review and quote.</div>`;
    showToast("Firebase configuration required to submit live enquiries.");
    return;
  }

  try {
    const { collection, addDoc, serverTimestamp } = fb.firestoreMod;
    const docRef = await addDoc(collection(fb.db, "transportEnquiries"), {
      ...payload,
      createdAt: serverTimestamp()
    });
    e.target.reset();
    statusEl.innerHTML = `<div class="callout"><strong>Enquiry Received (Ref: ${escapeHtml(docRef.id)}).</strong> Your request has been sent to ${escapeHtml(TRANSPORT_PROVIDER.name)}. This is an enquiry only; availability and fare quotation will be confirmed directly by the provider.</div>`;
    showToast("Transportation enquiry submitted!");
  } catch (err) {
    statusEl.innerHTML = `<div class="callout callout-warn">Unable to submit enquiry: ${escapeHtml(err.message)}</div>`;
  }
});

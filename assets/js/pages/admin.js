import { escapeHtml, showToast } from "../app.js";
import { getFirebaseServices } from "../firebase-config.js";
import { CATEGORIES, GEO_GROUPS } from "../data.js";

const ALLOWED_ROLES = ["super_admin", "content_manager", "transport_manager", "review_moderator"];

const loginView = document.getElementById("admin-login-view");
const dashView = document.getElementById("admin-dashboard-view");
const panelEl = document.getElementById("admin-panel-content");
const roleBadge = document.getElementById("admin-role-badge");
const logoutBtn = document.getElementById("btn-admin-logout");
const configWarn = document.getElementById("admin-config-warning");
const loginErr = document.getElementById("admin-login-error");

let fb = null;
let currentRole = null;
let currentUser = null;
let activeTab = "overview";

function confirmAction(title, message) {
  return new Promise((resolve) => {
    const modal = document.getElementById("confirm-modal");
    document.getElementById("confirm-title").textContent = title;
    document.getElementById("confirm-message").textContent = message;
    modal.classList.add("open");

    const okBtn = document.getElementById("confirm-ok");
    const cancelBtn = document.getElementById("confirm-cancel");
    const cleanup = (res) => {
      modal.classList.remove("open");
      okBtn.onclick = null;
      cancelBtn.onclick = null;
      resolve(res);
    };
    okBtn.onclick = () => cleanup(true);
    cancelBtn.onclick = () => cleanup(false);
  });
}

async function logAdminActivity(action, details) {
  if (!fb?.configured || !currentUser) return;
  try {
    const { collection, addDoc, serverTimestamp } = fb.firestoreMod;
    await addDoc(collection(fb.db, "adminActivityLogs"), {
      adminUid: currentUser.uid,
      adminEmail: currentUser.email,
      role: currentRole,
      action,
      details,
      createdAt: serverTimestamp()
    });
  } catch {
    // non-fatal
  }
}

function applyRoleVisibility() {
  document.querySelectorAll(".admin-nav-btn").forEach((btn) => {
    const rolesAttr = btn.getAttribute("data-roles");
    if (!rolesAttr) {
      btn.style.display = "block";
      return;
    }
    const allowed = rolesAttr.split(",");
    btn.style.display = allowed.includes(currentRole) ? "block" : "none";
  });
}

async function renderTab() {
  if (!fb?.configured || !currentRole) return;
  const { collection, getDocs, doc, setDoc, updateDoc, deleteDoc, addDoc, serverTimestamp } = fb.firestoreMod;

  if (activeTab === "overview") {
    const [destSnap, blogSnap, revSnap, photoSnap, trSnap, logSnap] = await Promise.all([
      getDocs(collection(fb.db, "destinations")),
      getDocs(collection(fb.db, "blogs")),
      getDocs(collection(fb.db, "reviews")),
      getDocs(collection(fb.db, "photoSubmissions")),
      getDocs(collection(fb.db, "transportEnquiries")),
      getDocs(collection(fb.db, "adminActivityLogs"))
    ]);

    const dests = destSnap.docs.map((d) => d.data());
    const pubDests = dests.filter((d) => d.status === "published").length;
    const draftDests = dests.filter((d) => d.status !== "published").length;
    const pendingRevs = revSnap.docs.filter((d) => d.data().status === "pending").length;
    const pendingPhotos = photoSnap.docs.filter((d) => d.data().status === "pending").length;
    const newTr = trSnap.docs.filter((d) => d.data().status === "new").length;

    panelEl.innerHTML = `
      <h1>Dashboard Overview</h1>
      <div class="stat-grid">
        <div class="stat-card"><div class="stat-val">${dests.length}</div><div class="stat-lbl">Total Destinations</div></div>
        <div class="stat-card"><div class="stat-val">${pubDests}</div><div class="stat-lbl">Published Destinations</div></div>
        <div class="stat-card"><div class="stat-val">${draftDests}</div><div class="stat-lbl">Draft Destinations</div></div>
        <div class="stat-card"><div class="stat-val">${blogSnap.size}</div><div class="stat-lbl">Blog Posts</div></div>
        <div class="stat-card"><div class="stat-val">${pendingRevs}</div><div class="stat-lbl">Pending Reviews</div></div>
        <div class="stat-card"><div class="stat-val">${pendingPhotos}</div><div class="stat-lbl">Pending Photos</div></div>
        <div class="stat-card"><div class="stat-val">${newTr}</div><div class="stat-lbl">New Transport Enquiries</div></div>
        <div class="stat-card"><div class="stat-val">${logSnap.size}</div><div class="stat-lbl">Activity Logs</div></div>
      </div>
    `;
    return;
  }

  if (activeTab === "destinations") {
    const snap = await getDocs(collection(fb.db, "destinations"));
    const rows = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    panelEl.innerHTML = `
      <h1>Manage Destinations</h1>
      <div class="info-box">
        <h3>Add / Update Destination</h3>
        <form id="admin-dest-form">
          <div class="grid-3" style="gap:0.75rem;">
            <div class="form-group"><label for="d-id">Slug ID *</label><input id="d-id" type="text" required placeholder="e.g. dolphin-nose" /></div>
            <div class="form-group"><label for="d-name">Name *</label><input id="d-name" type="text" required /></div>
            <div class="form-group"><label for="d-district">District *</label><input id="d-district" type="text" required value="Visakhapatnam" /></div>
            <div class="form-group"><label for="d-cat">Category *</label><select id="d-cat">${CATEGORIES.map((c) => `<option value="${c.id}">${escapeHtml(c.en)}</option>`).join("")}</select></div>
            <div class="form-group"><label for="d-geo">Geographical Group *</label><select id="d-geo">${GEO_GROUPS.map((g) => `<option value="${g.id}">${escapeHtml(g.en)}</option>`).join("")}</select></div>
            <div class="form-group"><label for="d-status">Status *</label><select id="d-status"><option value="published">Published</option><option value="draft">Draft</option></select></div>
            <div class="form-group"><label for="d-lat">Latitude *</label><input id="d-lat" type="number" step="0.0001" required /></div>
            <div class="form-group"><label for="d-lng">Longitude *</label><input id="d-lng" type="number" step="0.0001" required /></div>
            <div class="form-group"><label for="d-hours">Opening Hours</label><input id="d-hours" type="text" placeholder="e.g. 9:00 AM – 5:00 PM" /></div>
            <div class="form-group"><label for="d-price-status">Entry Price Status</label><select id="d-price-status"><option value="not_verified">Not verified</option><option value="free">Free entry</option><option value="verified">Verified paid</option></select></div>
            <div class="form-group"><label for="d-adult">Adult Price (₹)</label><input id="d-adult" type="number" min="0" /></div>
            <div class="form-group"><label for="d-source">Price Source URL</label><input id="d-source" type="url" placeholder="https://..." /></div>
          </div>
          <div class="form-group"><label for="d-short">Short Description *</label><textarea id="d-short" rows="2" required></textarea></div>
          <button type="submit" class="btn btn-primary btn-sm">Save Destination</button>
        </form>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Name</th><th>District</th><th>Status</th><th>Entry Price</th><th>Actions</th></tr></thead>
          <tbody>
            ${rows
              .map(
                (r) => `
              <tr>
                <td>${escapeHtml(r.name)}</td>
                <td>${escapeHtml(r.district)}</td>
                <td>${escapeHtml(r.status)}</td>
                <td>${escapeHtml(r.pricing?.displayText || "Entry price: Not verified")}</td>
                <td>
                  <button class="btn btn-outline btn-sm" data-toggle-dest="${escapeHtml(r.id)}:${escapeHtml(r.status)}">${r.status === "published" ? "Unpublish" : "Publish"}</button>
                  <button class="btn btn-accent btn-sm" data-del-dest="${escapeHtml(r.id)}">Delete</button>
                </td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;

    document.getElementById("admin-dest-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const id = document.getElementById("d-id").value.trim();
      const priceStatus = document.getElementById("d-price-status").value;
      const adultVal = document.getElementById("d-adult").value;
      const payload = {
        name: document.getElementById("d-name").value.trim(),
        district: document.getElementById("d-district").value.trim(),
        category: document.getElementById("d-cat").value,
        geoGroup: document.getElementById("d-geo").value,
        status: document.getElementById("d-status").value,
        coords: {
          lat: Number(document.getElementById("d-lat").value),
          lng: Number(document.getElementById("d-lng").value)
        },
        openingHours: document.getElementById("d-hours").value.trim() || "Not verified",
        shortDesc: document.getElementById("d-short").value.trim(),
        image: "assets/images/hero-vizag-coast.jpg",
        pricing: {
          status: priceStatus,
          adultPrice: priceStatus === "verified" && adultVal ? Number(adultVal) : null,
          displayText:
            priceStatus === "free"
              ? "Free entry"
              : priceStatus === "verified" && adultVal
              ? `₹${adultVal} Adult`
              : "Entry price: Not verified",
          sourceUrl: document.getElementById("d-source").value.trim() || "",
          lastVerifiedDate: new Date().toISOString().slice(0, 10)
        },
        updatedAt: serverTimestamp()
      };
      await setDoc(doc(fb.db, "destinations", id), payload, { merge: true });
      await logAdminActivity("SAVE_DESTINATION", id);
      showToast("Destination saved.");
      renderTab();
    });

    panelEl.querySelectorAll("[data-toggle-dest]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const [id, st] = btn.getAttribute("data-toggle-dest").split(":");
        const next = st === "published" ? "draft" : "published";
        await updateDoc(doc(fb.db, "destinations", id), { status: next });
        await logAdminActivity("TOGGLE_DESTINATION", `${id} -> ${next}`);
        renderTab();
      });
    });

    panelEl.querySelectorAll("[data-del-dest]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-del-dest");
        if (!(await confirmAction("Delete Destination", `Permanently delete ${id}?`))) return;
        await deleteDoc(doc(fb.db, "destinations", id));
        await logAdminActivity("DELETE_DESTINATION", id);
        renderTab();
      });
    });
    return;
  }

  if (activeTab === "blogs") {
    const snap = await getDocs(collection(fb.db, "blogs"));
    const rows = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    panelEl.innerHTML = `
      <h1>Manage Travel Guides &amp; Blogs</h1>
      <div class="info-box">
        <form id="admin-blog-form">
          <div class="grid-3" style="gap:0.75rem;">
            <div class="form-group"><label for="b-id">Slug ID *</label><input id="b-id" type="text" required /></div>
            <div class="form-group"><label for="b-title">Title *</label><input id="b-title" type="text" required /></div>
            <div class="form-group"><label for="b-cat">Category *</label><input id="b-cat" type="text" required value="City Guides" /></div>
          </div>
          <div class="form-group"><label for="b-excerpt">Excerpt *</label><textarea id="b-excerpt" rows="2" required></textarea></div>
          <div class="form-group"><label for="b-status">Status</label><select id="b-status"><option value="draft">Draft</option><option value="published">Published</option></select></div>
          <button type="submit" class="btn btn-primary btn-sm">Save Article</button>
        </form>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Title</th><th>Category</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            ${rows
              .map(
                (r) => `
              <tr>
                <td>${escapeHtml(r.title)}</td>
                <td>${escapeHtml(r.category)}</td>
                <td>${escapeHtml(r.status)}</td>
                <td>
                  <button class="btn btn-outline btn-sm" data-toggle-blog="${escapeHtml(r.id)}:${escapeHtml(r.status)}">${r.status === "published" ? "Unpublish" : "Publish"}</button>
                  <button class="btn btn-accent btn-sm" data-del-blog="${escapeHtml(r.id)}">Delete</button>
                </td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;

    document.getElementById("admin-blog-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const id = document.getElementById("b-id").value.trim();
      await setDoc(
        doc(fb.db, "blogs", id),
        {
          title: document.getElementById("b-title").value.trim(),
          category: document.getElementById("b-cat").value.trim(),
          excerpt: document.getElementById("b-excerpt").value.trim(),
          status: document.getElementById("b-status").value,
          author: currentUser.email,
          publishedAt: new Date().toISOString().slice(0, 10),
          image: "assets/images/hero-vizag-coast.jpg",
          content: [document.getElementById("b-excerpt").value.trim()]
        },
        { merge: true }
      );
      await logAdminActivity("SAVE_BLOG", id);
      showToast("Blog article saved.");
      renderTab();
    });

    panelEl.querySelectorAll("[data-toggle-blog]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const [id, st] = btn.getAttribute("data-toggle-blog").split(":");
        const next = st === "published" ? "draft" : "published";
        await updateDoc(doc(fb.db, "blogs", id), { status: next });
        await logAdminActivity("TOGGLE_BLOG", `${id} -> ${next}`);
        renderTab();
      });
    });

    panelEl.querySelectorAll("[data-del-blog]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-del-blog");
        if (!(await confirmAction("Delete Article", `Delete blog article ${id}?`))) return;
        await deleteDoc(doc(fb.db, "blogs", id));
        await logAdminActivity("DELETE_BLOG", id);
        renderTab();
      });
    });
    return;
  }

  if (activeTab === "reviews") {
    const revSnap = await getDocs(collection(fb.db, "reviews"));
    const rows = revSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
    panelEl.innerHTML = `
      <h1>Reviews &amp; Moderation Queue</h1>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Destination</th><th>Visitor</th><th>Rating</th><th>Comment</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            ${rows
              .map(
                (r) => `
              <tr>
                <td>${escapeHtml(r.destinationName || r.destinationId)}</td>
                <td>${escapeHtml(r.visitorName)}</td>
                <td>${r.rating}/5</td>
                <td>${escapeHtml(r.comment)}</td>
                <td>${escapeHtml(r.status)}</td>
                <td>
                  <button class="btn btn-teal btn-sm" data-rev-act="approved:${escapeHtml(r.id)}">Approve</button>
                  <button class="btn btn-outline btn-sm" data-rev-act="rejected:${escapeHtml(r.id)}">Reject</button>
                  <button class="btn btn-accent btn-sm" data-rev-del="${escapeHtml(r.id)}">Remove</button>
                </td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;
    panelEl.querySelectorAll("[data-rev-act]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const [status, id] = btn.getAttribute("data-rev-act").split(":");
        await updateDoc(doc(fb.db, "reviews", id), { status });
        await logAdminActivity("MODERATE_REVIEW", `${id} -> ${status}`);
        renderTab();
      });
    });
    panelEl.querySelectorAll("[data-rev-del]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-rev-del");
        if (!(await confirmAction("Remove Review", "Permanently delete this review?"))) return;
        await deleteDoc(doc(fb.db, "reviews", id));
        await logAdminActivity("DELETE_REVIEW", id);
        renderTab();
      });
    });
    return;
  }

  if (activeTab === "transport") {
    const trSnap = await getDocs(collection(fb.db, "transportEnquiries"));
    const rows = trSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
    panelEl.innerHTML = `
      <h1>Transportation Enquiries (Vizag Coastal Travels)</h1>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Customer</th><th>Route</th><th>Date</th><th>Vehicle</th><th>Status</th><th>Quotation / Update</th></tr></thead>
          <tbody>
            ${rows
              .map(
                (r) => `
              <tr>
                <td>${escapeHtml(r.customerName)}<br/><small>${escapeHtml(r.contactPhone)}</small></td>
                <td>${escapeHtml(r.pickupLocation)} → ${escapeHtml(r.destination)} (${r.passengers} pax)</td>
                <td>${escapeHtml(r.travelDate)}</td>
                <td>${escapeHtml(r.vehiclePreference)}</td>
                <td>${escapeHtml(r.status)}</td>
                <td>
                  <select data-tr-status="${escapeHtml(r.id)}" style="margin-bottom:4px;">
                    ${["new", "contacted", "quoted", "confirmed", "closed"]
                      .map((s) => `<option value="${s}" ${r.status === s ? "selected" : ""}>${s}</option>`)
                      .join("")}
                  </select>
                  <input type="text" data-tr-quote="${escapeHtml(r.id)}" value="${escapeHtml(r.quotationDetails || "")}" placeholder="Quotation note..." />
                </td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;
    panelEl.querySelectorAll("[data-tr-status]").forEach((sel) => {
      sel.addEventListener("change", async () => {
        const id = sel.getAttribute("data-tr-status");
        await updateDoc(doc(fb.db, "transportEnquiries", id), { status: sel.value });
        await logAdminActivity("UPDATE_TRANSPORT_STATUS", `${id} -> ${sel.value}`);
        showToast("Enquiry status updated.");
      });
    });
    panelEl.querySelectorAll("[data-tr-quote]").forEach((inp) => {
      inp.addEventListener("change", async () => {
        const id = inp.getAttribute("data-tr-quote");
        await updateDoc(doc(fb.db, "transportEnquiries", id), { quotationDetails: inp.value.trim() });
        await logAdminActivity("UPDATE_TRANSPORT_QUOTE", id);
        showToast("Quotation note saved.");
      });
    });
    return;
  }

  if (activeTab === "updates") {
    const snap = await getDocs(collection(fb.db, "travelUpdates"));
    const rows = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    panelEl.innerHTML = `
      <h1>Travel Updates &amp; Notices</h1>
      <div class="info-box">
        <form id="admin-upd-form">
          <div class="grid-3" style="gap:0.75rem;">
            <div class="form-group"><label for="u-title">Title *</label><input id="u-title" type="text" required /></div>
            <div class="form-group"><label for="u-source">Official Source *</label><input id="u-source" type="text" required /></div>
            <div class="form-group"><label for="u-status">Validity Status</label><select id="u-status"><option value="Active">Active</option><option value="Ongoing Advisory">Ongoing Advisory</option><option value="archived">Archived</option></select></div>
          </div>
          <div class="form-group"><label for="u-desc">Description *</label><textarea id="u-desc" rows="2" required></textarea></div>
          <button type="submit" class="btn btn-primary btn-sm">Publish Travel Update</button>
        </form>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Title</th><th>Source</th><th>Status</th><th>Updated</th></tr></thead>
          <tbody>${rows.map((r) => `<tr><td>${escapeHtml(r.title)}</td><td>${escapeHtml(r.source)}</td><td>${escapeHtml(r.validityStatus)}</td><td>${escapeHtml(r.updatedAt)}</td></tr>`).join("")}</tbody>
        </table>
      </div>
    `;
    document.getElementById("admin-upd-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const today = new Date().toISOString().slice(0, 10);
      await addDoc(collection(fb.db, "travelUpdates"), {
        title: document.getElementById("u-title").value.trim(),
        source: document.getElementById("u-source").value.trim(),
        validityStatus: document.getElementById("u-status").value,
        description: document.getElementById("u-desc").value.trim(),
        publishedAt: today,
        updatedAt: today
      });
      await logAdminActivity("CREATE_TRAVEL_UPDATE", document.getElementById("u-title").value.trim());
      renderTab();
    });
    return;
  }

  if (activeTab === "logs") {
    const snap = await getDocs(collection(fb.db, "adminActivityLogs"));
    const rows = snap.docs.map((d) => d.data());
    panelEl.innerHTML = `
      <h1>Administrative Activity Logs</h1>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Admin</th><th>Role</th><th>Action</th><th>Details</th></tr></thead>
          <tbody>
            ${rows.map((r) => `<tr><td>${escapeHtml(r.adminEmail)}</td><td>${escapeHtml(r.role)}</td><td>${escapeHtml(r.action)}</td><td>${escapeHtml(r.details)}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>
    `;
  }
}

document.querySelectorAll(".admin-nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".admin-nav-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeTab = btn.getAttribute("data-tab");
    renderTab();
  });
});

logoutBtn.addEventListener("click", async () => {
  if (fb?.configured) await fb.authMod.signOut(fb.auth);
});

document.getElementById("admin-login-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  loginErr.innerHTML = "";
  if (!fb?.configured) {
    loginErr.innerHTML = `<div class="callout callout-warn">Firebase is not configured yet. Follow <code>docs/FIREBASE_SETUP.md</code> to connect your dedicated Explore Vizag Firebase project.</div>`;
    return;
  }
  const email = document.getElementById("admin-email").value.trim();
  const password = document.getElementById("admin-password").value;
  try {
    await fb.authMod.signInWithEmailAndPassword(fb.auth, email, password);
  } catch (err) {
    loginErr.innerHTML = `<div class="callout callout-warn">${escapeHtml(err.message)}</div>`;
  }
});

async function initAdmin() {
  fb = await getFirebaseServices();
  if (!fb.configured) {
    configWarn.innerHTML = `<div class="callout callout-warn"><strong>Firebase Not Connected:</strong> Update <code>assets/js/firebase-config.js</code> with your dedicated Explore Vizag Firebase project credentials.</div>`;
    return;
  }

  fb.authMod.onAuthStateChanged(fb.auth, async (user) => {
    if (!user) {
      currentUser = null;
      currentRole = null;
      loginView.style.display = "block";
      dashView.style.display = "none";
      logoutBtn.style.display = "none";
      roleBadge.textContent = "Signed Out";
      return;
    }

    const tokenResult = await user.getIdTokenResult(true);
    const role = tokenResult.claims?.role;
    if (!ALLOWED_ROLES.includes(role)) {
      await fb.authMod.signOut(fb.auth);
      loginErr.innerHTML = `<div class="callout callout-warn">Access denied: your account does not hold a verified administrator role claim.</div>`;
      return;
    }

    currentUser = user;
    currentRole = role;
    roleBadge.textContent = `Role: ${role}`;
    roleBadge.className = "pill pill-verified";
    logoutBtn.style.display = "inline-flex";
    loginView.style.display = "none";
    dashView.style.display = "grid";
    applyRoleVisibility();
    renderTab();
  });
}

initAdmin();

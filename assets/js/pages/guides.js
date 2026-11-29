import { initLayout, loadBlogs, escapeHtml, showToast } from "../app.js";
import { getLocalizedField, getLang, t } from "../i18n.js";

initLayout("guides");

const blogsGrid = document.getElementById("blogs-grid");
const articleRoot = document.getElementById("article-root");

async function initGuides() {
  const blogs = await loadBlogs();

  if (blogsGrid) {
    const searchEl = document.getElementById("blog-search");
    const catEl = document.getElementById("blog-category");
    const cats = [...new Set(blogs.map((b) => b.category))];
    cats.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      catEl.appendChild(opt);
    });

    const renderList = () => {
      const q = searchEl.value.trim().toLowerCase();
      const cat = catEl.value;
      const filtered = blogs.filter((b) => {
        const matchQ = !q || b.title.toLowerCase().includes(q) || b.excerpt.toLowerCase().includes(q);
        const matchCat = !cat || b.category === cat;
        return matchQ && matchCat;
      });
      blogsGrid.innerHTML = filtered
        .map((b) => {
          const titleObj = getLocalizedField(b, "title");
          const excObj = getLocalizedField(b, "excerpt");
          return `
            <article class="card">
              <div class="card-media">
                <img src="../${escapeHtml(b.image)}" alt="${escapeHtml(titleObj.text)}" loading="lazy" />
                <span class="card-badge">${escapeHtml(b.category)}</span>
              </div>
              <div class="card-body">
                <div class="card-meta">${escapeHtml(b.publishedAt)} · ${escapeHtml(b.author)}</div>
                <h2 class="card-title">${escapeHtml(titleObj.text)}</h2>
                <p class="card-text">${escapeHtml(excObj.text)}</p>
                <div class="card-footer">
                  <a class="btn btn-primary btn-sm" href="./article.html?id=${encodeURIComponent(b.id)}">Read Article</a>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    };

    searchEl.addEventListener("input", renderList);
    catEl.addEventListener("change", renderList);
    renderList();
  }

  if (articleRoot) {
    const id = new URLSearchParams(window.location.search).get("id");
    const post = blogs.find((b) => b.id === id) || blogs[0];
    if (!post) {
      articleRoot.innerHTML = `<div class="callout">Article not found.</div>`;
      return;
    }
    document.title = `${post.title} — Explore Vizag`;
    const titleObj = getLocalizedField(post, "title");
    const isTranslated = getLang() === "en" || titleObj.translated;
    const related = blogs.filter((b) => b.id !== post.id).slice(0, 2);

    articleRoot.innerHTML = `
      <article style="max-width:820px;margin:0 auto;">
        <a href="./index.html" style="font-size:0.9rem;font-weight:600;">← Back to Travel Guides</a>
        <div style="margin-top:1rem;">
          <span class="pill pill-verified">${escapeHtml(post.category)}</span>
          <span style="font-size:0.85rem;color:var(--ink-500);margin-left:0.5rem;">Published ${escapeHtml(post.publishedAt)} by ${escapeHtml(post.author)}</span>
        </div>
        <h1 style="font-size:clamp(1.8rem,3.5vw,2.6rem);margin:0.75rem 0 1rem;">${escapeHtml(titleObj.text)}</h1>
        ${!isTranslated ? `<div class="callout callout-warn">${t("untranslatedNotice")}</div>` : ""}
        <img src="../${escapeHtml(post.image)}" alt="${escapeHtml(titleObj.text)}" style="width:100%;max-height:440px;object-fit:cover;border-radius:var(--radius-md);margin-bottom:1.5rem;" />
        <div class="info-box">
          ${(post.content || []).map((p) => `<p style="font-size:1.02rem;line-height:1.75;color:var(--ink-700);">${escapeHtml(p)}</p>`).join("")}
          <div style="display:flex;gap:0.6rem;flex-wrap:wrap;margin-top:1.5rem;padding-top:1rem;border-top:1px solid var(--border-subtle);">
            <button id="btn-share-article" type="button" class="btn btn-teal btn-sm">Copy Article Link</button>
            <a class="btn btn-outline btn-sm" href="../trip-planner/index.html">Plan Your Trip</a>
          </div>
        </div>
        ${
          related.length > 0
            ? `
          <h2 style="margin-top:2.5rem;margin-bottom:1rem;">Related Guides</h2>
          <div class="grid-2">
            ${related
              .map(
                (r) => `
              <article class="card">
                <div class="card-body">
                  <div class="card-meta">${escapeHtml(r.category)} · ${escapeHtml(r.publishedAt)}</div>
                  <h3 class="card-title">${escapeHtml(r.title)}</h3>
                  <p class="card-text">${escapeHtml(r.excerpt)}</p>
                  <a class="btn btn-outline btn-sm" href="./article.html?id=${encodeURIComponent(r.id)}">Read Guide</a>
                </div>
              </article>
            `
              )
              .join("")}
          </div>
        `
            : ""
        }
      </article>
    `;

    document.getElementById("btn-share-article")?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        showToast("Article link copied!");
      } catch {
        showToast("Copy link from your browser address bar.");
      }
    });
  }
}

initGuides();

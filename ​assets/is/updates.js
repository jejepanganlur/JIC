/* === JIC SERANG DYNAMIC UPDATES (LOWONGAN & BERITA) ===
 * Default: membaca file "data/update.json" (edit mudah langsung di GitHub).
 * Opsional Google Sheets: isi URL "Publish to web -> CSV" pada sheetCsvUrl di bawah.
 */
const JIC_UPDATES_CONFIG = {
  jsonUrl: "data/update.json",
  sheetCsvUrl: "",
  waNumber: "6285977228782"
};

function escHtml(s) {
  return String(s || "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function formatIndoDate(iso) {
  if (!iso) return "";
  const months = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
  const m = String(iso).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return escHtml(iso);
  return `${parseInt(m[3], 10)} ${months[parseInt(m[2], 10) - 1] || ""} ${m[1]}`;
}

function parseCsvLine(line) {
  const out = [];
  let cur = "", inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
    else if (ch === '"') { inQ = !inQ; }
    else if (ch === "," && !inQ) { out.push(cur.trim()); cur = ""; }
    else { cur += ch; }
  }
  out.push(cur.trim());
  return out;
}

function parseSheetCsv(text) {
  const lines = text.split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 2) return { jobs: [], news: [] };
  const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase().trim());
  const jobs = [], news = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i]);
    const row = {};
    headers.forEach((h, idx) => { row[h] = cols[idx] || ""; });
    const tipe = (row.tipe || row.type || "").toLowerCase();
    if (tipe === "job" || tipe === "lowongan") {
      jobs.push({
        id: row.id || `sheet-job-${i}`,
        title: row.judul || row.title || "Lowongan Jepang",
        program: row.program || "SSW",
        sector: row.bidang || row.sector || "",
        location: row.lokasi || row.location || "Jepang",
        salary: row.gaji || row.salary || "Hubungi admin",
        status: row.status || "Buka",
        deadline: row.batas || row.deadline || "",
        note: row.catatan || row.note || "",
        waText: row.wa || `Halo Admin JIC Serang, saya ingin menanyakan info lowongan: ${row.judul || ""}.`
      });
    } else if (tipe === "berita" || tipe === "kegiatan" || tipe === "news") {
      news.push({
        id: row.id || `sheet-news-${i}`,
        category: row.kategori || row.category || "Info",
        date: row.tanggal || row.date || "",
        title: row.judul || row.title || "Info Terbaru",
        summary: row.ringkasan || row.summary || "",
        link: row.link || "info.html"
      });
    }
  }
  return { jobs, news };
}

async function loadJicUpdates() {
  if (JIC_UPDATES_CONFIG.sheetCsvUrl) {
    try {
      const r = await fetch(JIC_UPDATES_CONFIG.sheetCsvUrl, { cache: "no-store" });
      if (r.ok) return parseSheetCsv(await r.text());
    } catch (e) { /* fallback below */ }
  }
  if (typeof window !== "undefined" && window.JIC_INLINE_UPDATES) {
    return window.JIC_INLINE_UPDATES;
  }
  try {
    const r = await fetch(JIC_UPDATES_CONFIG.jsonUrl, { cache: "no-store" });
    if (r.ok) return await r.json();
  } catch (e) { /* handled below */ }
  return { jobs: [], news: [] };
}

function renderJobCard(j) {
  const isOpen = String(j.status || "").toLowerCase() === "buka";
  const progCls = String(j.program || "").toLowerCase().includes("magang") ? "amber" : "crimson";
  const statusCls = isOpen ? "open" : "closed";
  const waMsg = encodeURIComponent(j.waText || `Halo Admin JIC Serang, saya ingin info lowongan: ${j.title}`);
  return `
    <article class="job-card">
      <div class="job-top">
        <span class="bento-chip ${progCls}">${escHtml(j.program || "SSW")}</span>
        <span class="status-pill ${statusCls}">${isOpen ? "Buka" : "Tutup"}</span>
      </div>
      <h3>${escHtml(j.title)}</h3>
      <div class="job-meta">
        ${j.sector ? `<span><strong>Bidang:</strong> ${escHtml(j.sector)}</span>` : ""}
        ${j.location ? `<span><strong>Lokasi:</strong> ${escHtml(j.location)}</span>` : ""}
        ${j.salary ? `<span><strong>Estimasi:</strong> ${escHtml(j.salary)}</span>` : ""}
      </div>
      ${j.note ? `<p class="job-note">${escHtml(j.note)}</p>` : ""}
      <div class="job-foot">
        <small>${escHtml(j.deadline || "")}</small>
        <a href="https://wa.me/${JIC_UPDATES_CONFIG.waNumber}?text=${waMsg}" target="_blank" rel="noopener noreferrer" class="mini-link">Tanya WA →</a>
      </div>
    </article>
  `;
}

function renderNewsCard(n) {
  const href = escHtml(n.link || "info.html");
  const isExt = /^https?:\/\//i.test(n.link || "");
  return `
    <article class="news-card">
      <div class="news-top">
        <span class="bento-chip navy">${escHtml(n.category || "Info")}</span>
        <time>${formatIndoDate(n.date)}</time>
      </div>
      <h3>${escHtml(n.title)}</h3>
      <p>${escHtml(n.summary)}</p>
      <a href="${href}"${isExt ? ' target="_blank" rel="noopener noreferrer"' : ""} class="mini-link">Selengkapnya →</a>
    </article>
  `;
}

(async function initUpdates() {
  const homeJobsEl = document.getElementById("homeJobs");
  const homeNewsEl = document.getElementById("homeNews");
  const allJobsEl = document.getElementById("allJobs");
  const allNewsEl = document.getElementById("allNews");
  if (!homeJobsEl && !homeNewsEl && !allJobsEl && !allNewsEl) return;

  const data = await loadJicUpdates();
  const jobs = Array.isArray(data.jobs) ? data.jobs : [];
  const news = Array.isArray(data.news) ? data.news : [];

  if (homeJobsEl) {
    const openFirst = [...jobs].sort((a, b) => (a.status === "Buka" ? -1 : 1) - (b.status === "Buka" ? -1 : 1));
    homeJobsEl.innerHTML = openFirst.slice(0, 2).map(renderJobCard).join("") ||
      `<div class="empty-update">Belum ada lowongan aktif. Cek lagi nanti atau konsultasi via WhatsApp.</div>`;
  }
  if (homeNewsEl) {
    homeNewsEl.innerHTML = news.slice(0, 2).map(renderNewsCard).join("") ||
      `<div class="empty-update">Belum ada berita terbaru.</div>`;
  }

  if (allJobsEl) {
    const renderFilteredJobs = (filter) => {
      const filtered = jobs.filter((j) => {
        if (filter === "all") return true;
        if (filter === "tutup") return String(j.status).toLowerCase() !== "buka";
        return String(j.program).toLowerCase().includes(filter);
      });
      allJobsEl.innerHTML = filtered.map(renderJobCard).join("") ||
        `<div class="empty-update">Tidak ada lowongan pada kategori ini.</div>`;
    };
    renderFilteredJobs("all");
    document.querySelectorAll("[data-job-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-job-filter]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderFilteredJobs(btn.dataset.jobFilter);
      });
    });
  }

  if (allNewsEl) {
    const renderFilteredNews = (filter) => {
      const filtered = news.filter((n) => filter === "all" || String(n.category).toLowerCase() === filter);
      allNewsEl.innerHTML = filtered.map(renderNewsCard).join("") ||
        `<div class="empty-update">Belum ada berita pada kategori ini.</div>`;
    };
    renderFilteredNews("all");
    document.querySelectorAll("[data-news-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-news-filter]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderFilteredNews(btn.dataset.newsFilter);
      });
    });
  }
})();

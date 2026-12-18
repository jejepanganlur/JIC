const WA_NUMBER = "6285977228782";

// Sticky Header Shadow
const siteHeader = document.getElementById("siteHeader");
window.addEventListener("scroll", () => {
  if (siteHeader) {
    siteHeader.classList.toggle("scrolled", window.scrollY > 20);
  }
});

// Mobile Slide-in Drawer
const navToggle = document.getElementById("navToggle");
const drawer = document.getElementById("mobileDrawer");
const drawerOverlay = document.getElementById("drawerOverlay");
const drawerClose = document.getElementById("drawerClose");

function openDrawer() {
  if (!drawer || !drawerOverlay) return;
  drawer.classList.add("open");
  drawerOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
  if (navToggle) navToggle.setAttribute("aria-expanded", "true");
}

function closeDrawer() {
  if (!drawer || !drawerOverlay) return;
  drawer.classList.remove("open");
  drawerOverlay.classList.remove("open");
  document.body.style.overflow = "";
  if (navToggle) navToggle.setAttribute("aria-expanded", "false");
}

if (navToggle) navToggle.addEventListener("click", openDrawer);
if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
if (drawerOverlay) drawerOverlay.addEventListener("click", closeDrawer);

// Drawer Accordion Submenus
document.querySelectorAll(".drawer-trigger").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".drawer-item");
    if (!item) return;
    const isExpanded = item.classList.toggle("expanded");
    btn.setAttribute("aria-expanded", String(isExpanded));
  });
});

document.querySelectorAll(".drawer-sub a, .drawer-direct").forEach((link) => {
  link.addEventListener("click", () => closeDrawer());
});

// FAQ Accordion
document.querySelectorAll(".faq-q").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq-item");
    if (!item) return;
    const isOpen = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
  });
});

// Scroll Reveal & Animated Bars
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        entry.target.querySelectorAll(".bar-fill").forEach((bar) => {
          bar.style.width = bar.dataset.width || "0%";
        });
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Gallery Preview Modal
const modalBackdrop = document.getElementById("infoModal");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");

function closeModal() {
  if (!modalBackdrop) return;
  modalBackdrop.classList.remove("open");
  document.body.style.overflow = "";
}

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    if (!modalBackdrop || !modalBody) return;
    const title = item.dataset.title || "Galeri JIC Serang";
    const desc =
      item.dataset.desc ||
      "Slot ini siap diisi foto asli kegiatan JIC Serang di folder assets/img/.";

    modalBody.innerHTML = `
      <h3 style="color:#0f2342;margin-bottom:8px;padding-right:36px;">${title}</h3>
      <p style="font-size:0.9rem;color:#475569;margin-bottom:16px;">${desc}</p>
      <div style="background:#f1f5f9;border:1px dashed #cbd5e1;border-radius:12px;padding:36px 20px;text-align:center;color:#475569;margin-bottom:18px;">
        <strong style="display:block;color:#0f2342;margin-bottom:4px;">Slot Foto Asli JIC Serang</strong>
        <span style="font-size:0.84rem;">Ganti elemen ini dengan <code>&lt;img src="assets/img/..."&gt;</code> saat foto dokumentasi siap.</span>
      </div>
      <a class="btn btn-outline btn-sm" href="https://www.instagram.com/jic_serang" target="_blank" rel="noopener noreferrer">Lihat Aktivitas di Instagram →</a>
    `;
    modalBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  });
});

if (modalClose) modalClose.addEventListener("click", closeModal);
if (modalBackdrop) {
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeDrawer();
    closeModal();
  }
});

// Contextual WhatsApp Registration Form
const regForm = document.getElementById("regForm");
if (regForm) {
  regForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nama = document.getElementById("nama").value.trim();
    const domisili = document.getElementById("domisili").value.trim();
    const program = document.getElementById("program").value;
    const kondisi = document.getElementById("kondisi")
      ? document.getElementById("kondisi").value
      : "";
    const catatan = document.getElementById("catatan").value.trim();

    let message = `Halo Admin JIC Serang,%0A%0ASaya ingin konsultasi / mendaftar:%0A`;
    message += `• *Nama:* ${encodeURIComponent(nama)}%0A`;
    message += `• *Domisili:* ${encodeURIComponent(domisili)}%0A`;
    if (kondisi) {
      message += `• *Kemampuan Saat Ini:* ${encodeURIComponent(kondisi)}%0A`;
    }
    message += `• *Minat Program:* ${encodeURIComponent(program)}`;
    if (catatan) {
      message += `%0A• *Pertanyaan:* ${encodeURIComponent(catatan)}`;
    }

    window.open(
      `https://wa.me/${WA_NUMBER}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  });
}

// Desktop Dropdown Click/Tap Toggle (improves touch & keyboard usability)
document.querySelectorAll(".nav-trigger").forEach((trigger) => {
  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const item = trigger.closest(".nav-item");
    if (!item) return;
    const willOpen = !item.classList.contains("open");
    document.querySelectorAll(".nav-item.open").forEach((el) => {
      el.classList.remove("open");
      const t = el.querySelector(".nav-trigger");
      if (t) t.setAttribute("aria-expanded", "false");
    });
    if (willOpen) {
      item.classList.add("open");
      trigger.setAttribute("aria-expanded", "true");
    }
  });
});

document.addEventListener("click", () => {
  document.querySelectorAll(".nav-item.open").forEach((el) => {
    el.classList.remove("open");
    const t = el.querySelector(".nav-trigger");
    if (t) t.setAttribute("aria-expanded", "false");
  });
});

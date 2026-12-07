/* Far Afield — progressive enhancement. Every page works without this file. */
(() => {
  "use strict";

  const doc = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- 1. Missing-photo placeholders --------------------------------- */
  // A .media frame whose <img> fails shows its destination duotone + caption.
  const markMissing = (img) => {
    const frame = img.closest(".media");
    if (!frame) return;
    frame.classList.add("is-missing");
    if (!frame.dataset.label) frame.dataset.label = img.alt || "";
  };
  document.querySelectorAll(".media img").forEach((img) => {
    if (img.complete && img.naturalWidth === 0) markMissing(img);
    else img.addEventListener("error", () => markMissing(img), { once: true });
  });

  /* ---- 2. Header: solid after scrolling, hide on scroll down ---------- */
  const header = document.querySelector(".site-header");
  if (header) {
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      header.classList.toggle("is-solid", y > 40);
      const hide = y > lastY && y > 480 && !doc.classList.contains("nav-open");
      header.classList.toggle("is-hidden", hide);
      lastY = y;
      ticking = false;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) { window.requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    update();
    // Never keep the header hidden while something inside it has focus.
    header.addEventListener("focusin", () => header.classList.remove("is-hidden"));
  }

  /* ---- 3. Mobile navigation ------------------------------------------ */
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    const label = toggle.querySelector(".nav-toggle__label");
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      if (label) label.textContent = open ? "Close" : "Menu";
      nav.classList.toggle("is-open", open);
      doc.classList.toggle("nav-open", open);
      if (open) nav.querySelector("a")?.focus();
    };
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
    });
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    window.matchMedia("(min-width: 860px)").addEventListener("change", (e) => { if (e.matches) setOpen(false); });
  }

  /* ---- 4. Reveal on scroll ------------------------------------------- */
  // <head> adds .js early (no flash); fall back to "everything visible".
  const revealEls = document.querySelectorAll("[data-reveal]");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    // Stagger siblings inside grids
    document.querySelectorAll("[data-reveal-group]").forEach((group) => {
      [...group.querySelectorAll("[data-reveal]")].forEach((el, i) => {
        el.style.setProperty("--reveal-delay", `${Math.min(i % 3, 2) * 90}ms`);
      });
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealEls.forEach((el) => io.observe(el));
  }

  /* ---- 5. Filter chips (destinations, culture, food) ------------------ */
  document.querySelectorAll("[data-filter-group]").forEach((group) => {
    const target = document.getElementById(group.dataset.filterGroup);
    const status = document.getElementById(group.dataset.filterStatus);
    if (!target) return;
    const items = [...target.children];
    const chips = [...group.querySelectorAll("[data-filter]")];
    const noun = group.dataset.noun || "items";

    const apply = (value) => {
      let shown = 0;
      items.forEach((item) => {
        const keys = (item.dataset.keys || "").split(" ");
        const match = value === "all" || keys.includes(value);
        item.hidden = !match;
        if (match) { shown++; item.classList.add("is-visible"); }
      });
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.filter === value)));
      if (status) {
        const chip = chips.find((c) => c.dataset.filter === value);
        const name = chip ? chip.dataset.name || chip.textContent.trim() : "";
        status.textContent = value === "all"
          ? `Showing all ${shown} ${noun}`
          : `Showing ${shown} ${noun} from ${name}`;
      }
      const url = new URL(window.location.href);
      if (value === "all") url.searchParams.delete("from"); else url.searchParams.set("from", value);
      window.history.replaceState(null, "", url);
    };

    chips.forEach((chip) => chip.addEventListener("click", () => apply(chip.dataset.filter)));
    // Deep link: culture.html?from=kyoto
    const initial = new URLSearchParams(window.location.search).get("from");
    if (initial && chips.some((c) => c.dataset.filter === initial)) apply(initial);
  });

  /* ---- 6. Gallery lightbox ------------------------------------------- */
  const galleries = document.querySelectorAll("[data-gallery]");
  if (galleries.length && "HTMLDialogElement" in window) {
    const icon = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    const dlg = document.createElement("dialog");
    dlg.className = "lightbox";
    dlg.setAttribute("aria-label", "Photo viewer");
    dlg.innerHTML = `
      <div class="lightbox__bar">
        <span class="lightbox__count" aria-live="polite"></span>
        <button type="button" class="icon-btn lightbox__close" aria-label="Close photo viewer">${icon('<path d="M6 6l12 12M18 6L6 18"/>')}</button>
      </div>
      <div class="lightbox__stage">
        <button type="button" class="icon-btn lightbox__prev" aria-label="Previous photo">${icon('<path d="M15 5l-7 7 7 7"/>')}</button>
        <div class="media"><img alt=""></div>
        <button type="button" class="icon-btn lightbox__next" aria-label="Next photo">${icon('<path d="M9 5l7 7-7 7"/>')}</button>
      </div>
      <p class="lightbox__caption"></p>`;
    document.body.appendChild(dlg);

    const frame = dlg.querySelector(".media");
    const img = frame.querySelector("img");
    const cap = dlg.querySelector(".lightbox__caption");
    const count = dlg.querySelector(".lightbox__count");
    let list = [];
    let index = 0;
    let opener = null;

    img.addEventListener("error", () => { frame.classList.add("is-missing"); frame.dataset.label = img.alt; });

    const show = (i) => {
      index = (i + list.length) % list.length;
      const src = list[index].querySelector("img");
      frame.classList.remove("is-missing");
      frame.dataset.label = "";
      img.src = src.currentSrc || src.src;
      img.alt = src.alt;
      cap.textContent = list[index].dataset.caption || src.alt;
      count.textContent = `${index + 1} / ${list.length}`;
    };

    galleries.forEach((gallery) => {
      const items = [...gallery.querySelectorAll(".gallery__item")];
      items.forEach((item, i) => item.addEventListener("click", () => {
        list = items; opener = item; show(i); dlg.showModal();
      }));
    });

    dlg.querySelector(".lightbox__close").addEventListener("click", () => dlg.close());
    dlg.querySelector(".lightbox__prev").addEventListener("click", () => show(index - 1));
    dlg.querySelector(".lightbox__next").addEventListener("click", () => show(index + 1));
    dlg.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") show(index - 1);
      if (e.key === "ArrowRight") show(index + 1);
    });
    dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target.classList.contains("lightbox__stage")) dlg.close(); });
    dlg.addEventListener("close", () => opener?.focus());
  }

  /* ---- 7. Footer year ------------------------------------------------- */
  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
})();

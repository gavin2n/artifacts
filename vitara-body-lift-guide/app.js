/* ==========================================================================
   1997 Suzuki Vitara Mk1 LWB (SV420D) Field Manual Interactive Controller
   - Persists workshop checklist completion to localStorage
   - Switches Commercial Kit vs DIY Fabrication BOM tabs cleanly
   - Supports "Unchecked Only" filter, Print/PDF export, and Desktop Scrollspy
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "vitara_sv420d_body_lift_checks_v1";

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_err) {
      return {};
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_err) {
      // Ignore storage quota / private mode issues cleanly
    }
  }

  function initChecklists() {
    const state = loadState();
    const checkboxes = Array.from(document.querySelectorAll('input[type="checkbox"][data-check-id]'));
    const progressFill = document.getElementById("progress-fill");
    const progressCount = document.getElementById("progress-count");
    const mobileProgress = document.getElementById("mobile-progress");

    function updateProgress() {
      const total = checkboxes.length;
      const done = checkboxes.filter((cb) => cb.checked).length;
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;

      if (progressFill) progressFill.style.width = pct + "%";
      if (progressCount) progressCount.textContent = done + " / " + total + " (" + pct + "%)";
      if (mobileProgress) mobileProgress.textContent = done + "/" + total;
    }

    checkboxes.forEach((cb) => {
      const id = cb.getAttribute("data-check-id");
      const row = cb.closest(".check-item");

      if (state[id]) {
        cb.checked = true;
        if (row) row.classList.add("is-checked");
      }

      cb.addEventListener("change", () => {
        if (cb.checked) {
          state[id] = true;
          if (row) row.classList.add("is-checked");
        } else {
          delete state[id];
          if (row) row.classList.remove("is-checked");
        }
        saveState(state);
        applyUncheckedFilter();
        updateProgress();
      });
    });

    const resetBtn = document.getElementById("reset-checks-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (!window.confirm("Reset all checklist tick-boxes across the manual?")) return;
        checkboxes.forEach((cb) => {
          cb.checked = false;
          const row = cb.closest(".check-item");
          if (row) {
            row.classList.remove("is-checked");
            row.classList.remove("hidden-by-filter");
          }
        });
        saveState({});
        const filterToggle = document.getElementById("filter-unchecked-only");
        if (filterToggle) filterToggle.checked = false;
        updateProgress();
      });
    }

    updateProgress();
  }

  function applyUncheckedFilter() {
    const filterToggle = document.getElementById("filter-unchecked-only");
    const onlyUnchecked = filterToggle ? filterToggle.checked : false;
    const rows = document.querySelectorAll(".check-item");

    rows.forEach((row) => {
      const cb = row.querySelector('input[type="checkbox"]');
      if (onlyUnchecked && cb && cb.checked) {
        row.classList.add("hidden-by-filter");
      } else {
        row.classList.remove("hidden-by-filter");
      }
    });
  }

  function initFilterToggle() {
    const filterToggle = document.getElementById("filter-unchecked-only");
    if (!filterToggle) return;
    filterToggle.addEventListener("change", applyUncheckedFilter);
  }

  function initTabs() {
    const tabButtons = Array.from(document.querySelectorAll(".tab-btn[data-tab-target]"));
    const tabPanels = Array.from(document.querySelectorAll(".tab-panel[id]"));

    function activateTab(targetId) {
      tabButtons.forEach((btn) => {
        const isTarget = btn.getAttribute("data-tab-target") === targetId;
        btn.setAttribute("aria-selected", isTarget ? "true" : "false");
      });
      tabPanels.forEach((panel) => {
        panel.classList.toggle("active", panel.id === targetId);
      });
    }

    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activateTab(btn.getAttribute("data-tab-target"));
      });
    });
  }

  function initPrintButtons() {
    document.querySelectorAll("[data-print-manual]").forEach((btn) => {
      btn.addEventListener("click", () => window.print());
    });
  }

  function initNavigation() {
    const mobileJump = document.getElementById("mobile-section-jump");
    if (mobileJump) {
      mobileJump.addEventListener("change", (e) => {
        const targetId = e.target.value;
        if (!targetId) return;
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }

    const tocLinks = Array.from(document.querySelectorAll(".toc-link"));
    const sections = tocLinks
      .map((link) => {
        const id = link.getAttribute("href").replace(/^#/, "");
        return { link, el: document.getElementById(id) };
      })
      .filter((item) => item.el !== null);

    if ("IntersectionObserver" in window && sections.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              tocLinks.forEach((l) => l.classList.remove("active"));
              const match = sections.find((s) => s.el === entry.target);
              if (match) match.link.classList.add("active");
            }
          });
        },
        { rootMargin: "-15% 0px -70% 0px", threshold: 0.01 }
      );
      sections.forEach((s) => observer.observe(s.el));
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initChecklists();
    initFilterToggle();
    initTabs();
    initPrintButtons();
    initNavigation();
  });
})();

# gavin2n / artifacts

Shared static GitHub Pages artifact repository organizing self-contained web manuals and technical documentation in individual subfolders.

## Live Structure

- **[`/` (Root Portal)](index.html)** — Hub linking all published artifact subfolders (`.nojekyll` enabled for direct raw HTML/PDF serving).
- **[`/vitara-body-lift-guide/`](vitara-body-lift-guide/index.html)** — **1997 Suzuki Vitara Mk1 LWB (`SV420D`) 2" Body Lift, Welding & Rustproofing Field Manual** (Mazda RF 2.0 TD + `03-72LE` 4-speed automatic, UK RHD):
  - Full interactive 12-section workshop manual (`110` tracked checkboxes, A4 print layout).
  - Dedicated [`sources/`](vitara-body-lift-guide/sources/index.html) Onboard Source Library containing 5 Suzuki FSM / body-lift PDFs (~115 MB total, all `< 38 MB` each) + 40 offline HTML technical dossiers.

## Publishing URLs

- Root Hub: `https://gavin2n.github.io/artifacts/`
- Vitara Field Manual: `https://gavin2n.github.io/artifacts/vitara-body-lift-guide/`
- Vitara Onboard Source Library: `https://gavin2n.github.io/artifacts/vitara-body-lift-guide/sources/`

## Adding Future Artifacts

1. Add a new directory under root (e.g. `my-project/`).
2. Add an artifact card inside root `index.html` linking to `my-project/index.html`.
3. Commit and push to `main`.

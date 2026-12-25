# Riftloom — Expanded (0.23.0 – 0.25.0)

An expanded repository built on **Riftloom** (originally `firefliesalco/riftloom`, v0.22.2), adding **three full challenge leagues** adhering to Riftloom's core engine, prose style, stat DSL, 3D rendering, procedural audio, Loom (Atlas) progression, Forge crafting tabs, Convergence bosses, skills, and Unique item design:

- **0.23.0 — The Bellfoundry** (`src/leagues/league23_bellfoundry.ts`)
- **0.24.0 — The Salt Meridian** (`src/leagues/league24_saltmeridian.ts`)
- **0.25.0 — The Waxwork Archive** (`src/leagues/league25_waxwork.ts`) *(Current Active League)*

## Repository Structure

Matches the standalone static layout of `firefliesalco/riftloom` at the repository root:

- **`index.html`**, **`style.css`**, **`game.js`**, **`.nojekyll`**, **`THIRD-PARTY-LICENSES.txt`** — Complete standalone game (including all three new leagues compiled directly into `game.js`).
- **`src/leagues/`** — Editable TypeScript source modules for the three new leagues (`0.23.0`, `0.24.0`, `0.25.0`).
- **`scripts/build-game.mjs`** — Rebundles `src/leagues/` into root `game.js` via `npm run build`.
- **`PATCH_NOTES.md`** — Full Path of Exile–formatted patch notes for all three leagues (also readable in-game under **Guide > Patch Notes**).

## Playing & Development

- Needs an up-to-date desktop browser with hardware acceleration enabled.
- Hero saves live in `localStorage`; export backups from **Settings** periodically.
- Keep the game open in one tab only.

## Deploying to GitHub Pages

Works with **either** GitHub Pages deployment mode out of the box:

- **GitHub Actions (recommended):** In **Settings → Pages**, set **Source** to **GitHub Actions** — `.github/workflows/deploy-pages.yml` publishes automatically on every push to `main`.
- **Direct Branch Deploy:** In **Settings → Pages**, set **Source** to **Deploy from a branch** (`main` / `/ (root)`).

Library licences are in `THIRD-PARTY-LICENSES.txt`.

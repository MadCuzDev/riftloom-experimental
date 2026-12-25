# Riftloom — Expanded (0.23.0 – 0.25.0)

An expanded repository built on **Riftloom** (originally `firefliesalco/riftloom`, v0.22.2), adding **three full challenge leagues** adhering to Riftloom's core engine, prose style, stat DSL, 3D rendering, procedural audio, Loom (Atlas) progression, Forge crafting tabs, Convergence bosses, skills, and Unique item design:

- **0.23.0 — The Bellfoundry** (`src/leagues/league23_bellfoundry.ts`)
- **0.24.0 — The Salt Meridian** (`src/leagues/league24_saltmeridian.ts`)
- **0.25.0 — The Waxwork Archive** (`src/leagues/league25_waxwork.ts`) *(Current Active League)*

## Architecture

- **`src/leagues/`** — Clean, typed TypeScript modules implementing each league's zone encounter, Forge crafting tab, combat modifiers (`B`), skills (`st`), specialisation trees (`Ph`), Uniques (`Z`), Convergence boss (`Ft` / `Vn`), Loom branch, 3D VFX, Web Audio cues, and Guide chapters.
- **`scripts/build-core.mjs`** — Deterministic, assertion-verified script that injects the `window.__riftloomExt` lifecycle hooks into the upstream Riftloom engine bundle (`public/riftloom-core.js`).
- **`PATCH_NOTES.md`** — Full Path of Exile–formatted patch notes for all three leagues (also readable in-game under **Guide > Patch Notes**).

## Playing & Development

- Needs an up-to-date desktop browser with hardware acceleration enabled.
- Hero saves live in `localStorage`; export backups from **Settings** periodically.
- Keep the game open in one tab only.

Library licences are in `THIRD-PARTY-LICENSES.txt`.


# Palladium Core (Foundry VTT)

A modular, IP-clean core system inspired by Palladium-style mechanics. This starter build includes:

- Attributes (I.Q., M.E., M.A., P.S., P.P., P.E., P.B., Spd)
- Derived stats (HP, S.D.C., carry/lift, thrown ranges)
- Armor/Natural AR handling
- Conditions (Exhausted, Knocked Down)
- Combat pipeline (initiative → strike → defense → damage → roll-with-impact → apply)
- Hand-to-Hand (H2H) paths and level syncing
- Skill framework with modifiers & prerequisites
- Alignment definitions

## Manual Install
1. Download the zip `palladium-core-0.1.0.zip`.
2. Extract into your Foundry data path: `Data/systems/palladium-core`.
3. In Foundry **Configuration** → **Game Systems**, enable **Palladium Core**.

> This starter is not an official Palladium Books product. It contains no copyrighted text or tables.

## Development setup
1. Clone the repo.
2. Copy the folder to your Foundry data path: `Data/systems/palladium-core`.
3. Launch Foundry and select this system for a test world.
4. Edit files and reload the world to verify changes.

## Branching & commits
- Use feature branches: `feature/<short-description>`.
- Prefer Conventional Commits:
- `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`

## Pull request process
1. Create a PR against `main`.
2. Ensure these are satisfied:
 - The PR has a clear description of the change and rationale.
 - Code compiles in Foundry (no console errors on world load).
 - Combat and skill flows are manually tested (add steps in PR).
 - No copyrighted text or assets were added.
3. **Approvals**:
 - This repo enforces **Required reviews from CODEOWNERS**.
 - At least one approval is required before merge.
4. **Checks** (optional): If/when CI is added, all required checks must pass.

## Releasing
- Update `system.json` version.
- Tag a release matching the version.
- If hosting manifests for one-click installs, update `manifest` and `download` URLs.

## Security & CI tips
- Avoid automatic builds on untrusted PRs.
- Prefer GitHub Actions with required status checks.

## Filing issues
- Use GitHub Issues with the template: expected behavior, actual behavior, steps to reproduce, environment.

## Code ownership
- See `.github/CODEOWNERS`.

## Continuous Integration (CI)

This repository includes a GitHub Actions workflow (`.github/workflows/ci.yml`) that runs on every push and pull request to `main`.

### What it does
- Checks out the repository.
- Validates that `system.json` exists.
- Performs a syntax check on all `.mjs` files using `node --check`.

### Why it matters
- Ensures the system manifest is present for Foundry compatibility.
- Prevents syntax errors before merging changes.

### How to run locally
```bash
find . -name "*.mjs" -print0 | xargs -0 -n1 node --check

---
Maintainer: @seanhook

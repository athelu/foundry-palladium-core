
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

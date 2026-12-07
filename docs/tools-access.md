# Tool access checklist

Keep this list current as tools are installed or integrations are enabled. Do not add credentials or tokens to this file.

## Needed for the current workflow

- [x] **Node.js 22+ and npm** — installed locally. This VS Code terminal omits Node.js from `PATH`, so commands were run with a temporary PATH adjustment; the production build and local browser smoke test passed.
- [x] **Git** — local work is on `feature/github-pages-starter`, based on `origin/main`; use Git for status, commits, branches, and pushing to the configured GitHub remote. Git is enough for basic repository collaboration.
- [x] **GitHub remote** — `origin` points to `https://github.com/insequor/recurmania.git`.
- [x] **GitHub authentication** — verified: this environment can read and fetch the configured repository. If credentials expire later, use VS Code's GitHub sign-in or Git Credential Manager browser flow; never paste a token into chat or commit one.
- [ ] **GitHub Pages settings** — enable Pages with **GitHub Actions** as the source after the workflow is pushed. No API token is required if settings are changed in the GitHub web UI.
- [ ] **Microsoft Entra app registration access** — register the single-page app, add local and Pages redirect URIs, and grant delegated `Files.ReadWrite.AppFolder`. No app secret is needed or wanted.
- [ ] **Personal Microsoft test account** — exercise sign-in, consent, app-folder creation, CRUD, and image uploads end to end.

## Helpful, optional integrations

- [ ] **Beads** — planned structured task tracking. Once available, agree on how tasks reference decisions and discussion notes in this repository.
- [ ] **`gh` CLI** — optional convenience for GitHub issues, pull requests, workflow runs, and repository settings. Not necessary to push code; Git alone is sufficient.
- [ ] **Browser automation** — use the built-in VS Code browser tools if they can reach the local Vite server. If repeatable cross-browser tests or richer inspection are needed, add Playwright and optionally a Playwright MCP server. The MCP server is a convenience, not a requirement; Playwright tests can also run through npm scripts/CI.
- [ ] **GitHub MCP/API integration** — optional if we want the assistant to manage issues, pull requests, or workflow data directly. Prefer least-privilege project-scoped access; do not share a personal access token in chat or commit it.

## Suggested order

1. Make Node.js/npm available on the normal terminal PATH for convenient development.
2. Sign in to GitHub through VS Code/Git Credential Manager if prompted, then push the repository.
3. Enable GitHub Pages with GitHub Actions as the source in repository settings.
4. Register the Entra SPA using the local Vite origin and the spike URL `https://insequor.github.io/recurmania/s/list/pike/list/`.
5. Add Beads and browser automation when they are ready/useful; `gh` remains optional.
# Discussion log

Append concise, dated summaries of decisions, rationale, and unresolved questions. Do not copy secrets, access tokens, or personal data into this file.

## 2026-12-07 — Initial scope

- User wants a simple static web app that can grow from a table or image-upload use case.
- User is comfortable with JavaScript and Python, prefers not to use React.
- Agreed first identity scope: personal Microsoft accounts; each person sees their own data.
- Proposed and accepted starter stack: vanilla JavaScript/HTML/CSS, Vite, MSAL Browser, Microsoft Graph, GitHub Pages.
- Work starts in the existing local `habits` folder; the user will create the GitLab repository and push later.
- User supplied `https://github.com/insequor/recurmania.git` as the repository to use; it is configured locally as `origin`.
- User confirmed GitHub Pages as hosting. This supersedes the earlier GitLab Pages choice; use GitHub Actions to deploy the static build.
- GitHub remote authentication is working: `origin/main` was fetched and the starter work is on `feature/github-pages-starter`, based on that initial commit. The starter files are not committed or pushed yet.
- User wants project discussions and decisions captured in Markdown until additional collaboration tools are set up.
- User plans to bring Beads. GitHub CLI (`gh`) and browser-testing options are documented in [tool access checklist](tools-access.md).

## Open questions

- Which display name and visual direction should replace the temporary “Little Things” branding?
- Which browsers/devices should be the supported baseline?
- When Beads is available, how should its tasks link to the Markdown decision log and GitHub issues?
- Decide the product scope, framework, and startup/deployment path for the future main app when that work begins.

## 2026-12-07 — Spike organization

- User initially requested the current page at `/s/list/pike/list/` and a repository layout that supports multiple spikes before the main app exists.
- Current prototype source is organized under `spikes/list/pike/list/`; reserve `app/` for the future main application.
- GitHub Pages build output retains each spike route. The current Pages workflow publishes this spike only; extend it when the main app is ready.

## 2026-12-07 — GitHub Pages enabled

- User made the GitHub repository public so Pages could be used on the current plan.
- GitHub Pages was configured to use GitHub Actions; a manual workflow run completed successfully.
- The initial route was deployed at `https://insequor.github.io/recurmania/s/list/pike/list/`.
- Microsoft sign-in is still in setup mode until the Entra SPA registration and `VITE_ENTRA_CLIENT_ID` Actions variable are configured.

## 2026-12-07 — Spike URL correction

- User corrected the public route: serve the current list spike at `/spikes/list/` instead of `/s/list/pike/list/`.
- Keep the implementation source isolated at `spikes/list/pike/list/`; emit its Pages artifact at `dist/spikes/list/`.
- For MSAL, the full production SPA redirect URI is `https://insequor.github.io/recurmania/spikes/list/`.

## 2026-12-08 — Shared MSAL callback

- User added production/local redirect URIs and asked how to avoid one Entra URI per spike.
- User confirmed the shared callback URIs have been added to the Entra app registration.
- Adopt one shared static callback at `/auth/redirect.html`, implemented with the MSAL Browser v5 redirect bridge. Register only this callback URI for production and its localhost equivalent for development.
- Keep per-user sign-in and OneDrive access in each spike; the shared page only relays the auth response.
# Recurmania

Recurrent activity management, with an AI twist.

This repository is organized for the future main app and small, separately deployable experiments (“spikes”). The current notes-and-images prototype is served at [`/s/list/pike/list/`](https://insequor.github.io/recurmania/s/list/pike/list/).

## Repository layout

- `app/` — reserved for the future main application.
- `spikes/<area>/<name>/` — isolated experiments. The current spike lives in [spikes/list/pike/list/](spikes/list/pike/list/).
- `docs/` — shared architecture decisions, discussion history, and tooling notes.
- `.github/workflows/pages.yml` — builds the static site and deploys it to GitHub Pages.
- `vite.config.js` — local development and nested Pages output configuration.

See the [List / Pike / List spike guide](spikes/list/pike/list/README.md) for running the current prototype and configuring Microsoft sign-in.

## Development

Requirements: Node.js 22 or newer and npm. From the repository root, run `npm install`, then `npm run dev` to start the current spike locally. Run `npm run build` to generate the Pages artifact under `dist/s/list/pike/list/`.

GitHub Pages should use **GitHub Actions** as the build source. The workflow currently publishes this spike; when the main app is ready, extend the build to publish it at the site root while keeping each spike under its own route.

## Collaboration

Record accepted project decisions in [docs/decisions.md](docs/decisions.md), and add dated discussion summaries or open questions to [docs/discussion-log.md](docs/discussion-log.md). Keep [docs/tools-access.md](docs/tools-access.md) current as tooling becomes available.

# List / Pike / List

An isolated prototype for keeping personal notes and small images, served at `/spikes/list/`. Its source stays isolated under `spikes/list/pike/list/`. It uses vanilla JavaScript, Vite, Microsoft sign-in, and each signed-in user's private OneDrive app folder. GitHub Pages serves the static app; it does not store user data.

## Run locally

From the repository root (Node.js 22+ and npm required):

1. Copy the root `.env.example` to `.env.local` and set `VITE_ENTRA_CLIENT_ID` to your Entra application's client ID.
2. Run `npm install` once at the repository root.
3. Run `npm run dev` and open the local URL Vite prints.
4. Run `npm run build` to generate the Pages files under `dist/spikes/list/`; run `npm run preview` to preview the production build.

Without a client ID, the signed-out page loads with a setup notice, but sign-in and OneDrive operations are unavailable.

## Microsoft app registration

Configure an Entra app registration for **Personal Microsoft accounts** as a **Single-page application (SPA)**. Register both the local Vite origin (usually `http://localhost:5173/`) and the production redirect URI:

`https://insequor.github.io/recurmania/spikes/list/`

Grant the delegated Microsoft Graph permission `Files.ReadWrite.AppFolder`. Set `VITE_ENTRA_CLIENT_ID` as a GitHub Actions repository variable for the deployment build: open the repository's **Settings → Secrets and variables → Actions → Variables**, choose **New repository variable**, use the name `VITE_ENTRA_CLIENT_ID`, and set the Application (client) ID as its value. This client ID is public configuration, not a secret. Do not put client secrets or access tokens in the frontend.

## Prototype limits

- Images are limited to 4 MB per upload.
- Removing a note does not yet delete its image file from OneDrive.
- Notes share one JSON file, so concurrent edits across tabs/devices are not conflict-safe.
- This spike is intentionally independent from the future main app. Promote reusable ideas only after recording the decision in the shared docs.

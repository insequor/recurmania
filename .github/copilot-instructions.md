# Project collaboration instructions

- Keep the app static and framework-free unless a recorded decision changes that; do not introduce React by default.
- Read `README.md` and the relevant files in `docs/` before making architectural changes.
- Keep experiments isolated under `spikes/<area>/<name>/`; reserve `app/` for the future main app. Preserve each spike's route in the GitHub Pages build.
- Reuse the shared MSAL redirect bridge at `/auth/redirect.html` for all spikes; keep it in the Pages artifact and avoid per-spike Entra redirect registrations.
- Record accepted architecture/product decisions in `docs/decisions.md`; append concise discussion summaries and unresolved questions to `docs/discussion-log.md`.
- Keep `docs/tools-access.md` accurate when local tools, GitHub access, Microsoft registration, Beads, or browser automation change.
- Never commit `.env.local`, client secrets, access tokens, or user data. The Entra client ID is public configuration, not a secret.
- Keep per-user data in that user's OneDrive app folder. Do not treat GitHub Pages as an API or database.
- Prefer semantic HTML, accessible controls, safe text rendering, and responsive CSS.
- After code changes, run the available build/tests and report any checks that could not be run.
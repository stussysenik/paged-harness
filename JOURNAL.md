# Journal — paged-harness

## 2026-12-06 — V1 scaffold

- Owner asked for a lightweight harness prototype with one request per screen, left/right navigation, scroll for long content, mock now but model-loadable later.
- Decision: do not fork `pi`/OpenCode/Codex yet; own paged UI + session format + adapter interface.
- Built: Bun server, mock adapter, OpenAI-compatible adapter slot, paged web UI.
- Evidence: local server started and `/api/status` + `/api/chat` responded (see session transcript).
- Verified: `bun run dev` served `http://localhost:3333` (HTTP 200, 1757 bytes); `/api/status` returned `{"ok":true,"ready":false,"model":"mock"}`; `/api/chat` returned mock reply for "hello harness".

## 2026-12-06 — Mock demos

- Expanded mock adapter with canned `hello`/`plan`/`long` replies.
- Verified: `hello` returned paged demo text; `long` returned 40 lines (scroll proof).

## 2026-12-06 — UI flow verified

- Chrome DevTools a11y snapshot verified: hello screen (1/1), long screen (2/2, 40 lines), prev/next button and ArrowRight navigation, status done, model mock.

## 2026-12-06 — Landing page

- Added `public/landing.html` (Scandinavian design note, constrained todo, transparent/private/modular blocks).
- Verified: HTTP 200 (4305 bytes); a11y snapshot showed design sections, 8 todo items, prototype link.
- Pushed to `https://github.com/stussysenik/paged-harness`.

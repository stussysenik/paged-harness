# Paged Harness — OpenSpec (draft)

## Problem
- Agent work is trapped in long vertical transcripts.
- Hard to review one request, its result, and proof.
- Hard to present or sell as a calm product experience.

## Product
- A local-first harness UI where one request equals one screen.
- Left/right navigation between screens.
- Scroll inside long screens.
- Model backend is pluggable.

## Building blocks
- Session format: request/response screens with timestamps and status.
- UI shell: paged screen renderer, keyboard navigation, index.
- Adapter interface: mock, OpenAI-compatible, future pi/OpenCode/Codex.
- Run log: visible status and model/source.
- Privacy: local by default, no telemetry.

## V1 scope
- Local web UI.
- Mock adapter works with no keys.
- OpenAI-compatible adapter via env (`MODEL_BASE_URL`, `MODEL_NAME`, `MODEL_KEY`).
- Arrow-key screen navigation and scrollable content.

## Non-goals (V1)
- No auth, no cloud sync, no multi-user.
- No tool execution sandbox.
- No fork of pi/OpenCode/Codex.

## Next
- Stream responses.
- Persist sessions to JSON.
- Add pi adapter.
- Add tool/run evidence per screen.

# paged-harness

One request per screen. Local-first harness prototype.

## Run

```sh
cd /Users/s3nik/Desktop/paged-harness
bun run dev
```

Open `http://localhost:3333`.

## Model slot

Default: mock adapter.

Real model (OpenAI-compatible):

```sh
export MODEL_BASE_URL="http://localhost:11434/v1"
export MODEL_NAME="your-model"
export MODEL_KEY="local"
bun run dev
```

## Controls

- `send` or `Cmd/Ctrl+Enter`: send request
- `←` / `→`: previous/next screen
- long content: scroll inside each pane

## Landing page

Open `http://localhost:3333/landing.html` for the design note.

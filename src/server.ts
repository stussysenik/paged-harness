import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { mockReply } from "./adapters/mock.ts";
import { modelStatus, openAiCompatibleReply } from "./adapters/openai-compatible.ts";
import type { ChatInput } from "./session.ts";

const pub = join(import.meta.dir, "../public");
const port = Number(process.env.PORT ?? 3333);

const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

async function serve(path: string) {
  const name = path === "/" ? "/index.html" : path;
  const file = join(pub, name);
  if (!file.startsWith(pub)) return new Response("forbidden", { status: 403 });
  const body = await readFile(file).catch(() => null);
  if (body === null) return new Response("not found", { status: 404 });
  return new Response(body, { headers: { "content-type": types[extname(file)] ?? "application/octet-stream" } });
}

Bun.serve({
  port,
  async fetch(req) {
    const url = new URL(req.url);
    if (req.method === "GET" && url.pathname === "/api/status") {
      return Response.json({ ok: true, ...modelStatus() });
    }
    if (req.method === "POST" && url.pathname === "/api/chat") {
      const input = (await req.json()) as ChatInput;
      const status = modelStatus();
      try {
        const out = status.ready ? await openAiCompatibleReply(input) : await mockReply(input);
        return Response.json(out);
      } catch (err) {
        const message = err instanceof Error ? err.message : "unknown error";
        return Response.json({ error: message }, { status: 500 });
      }
    }
    if (req.method === "GET") return serve(url.pathname);
    return new Response("method not allowed", { status: 405 });
  },
});

console.log(`paged-harness http://localhost:${port}`);

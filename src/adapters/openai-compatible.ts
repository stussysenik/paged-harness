import type { ChatInput, ChatOutput } from "../session.ts";

type Config = { baseUrl: string; model: string; key: string };

function config(): Config | null {
  const baseUrl = process.env.MODEL_BASE_URL?.trim();
  const model = process.env.MODEL_NAME?.trim();
  const key = process.env.MODEL_KEY?.trim();
  if (!baseUrl || !model || !key) return null;
  return { baseUrl: baseUrl.replace(/\/$/, ""), model, key };
}

export async function openAiCompatibleReply(input: ChatInput): Promise<ChatOutput> {
  const cfg = config();
  if (!cfg) {
    throw new Error("model not configured: set MODEL_BASE_URL, MODEL_NAME, MODEL_KEY");
  }
  const res = await fetch(`${cfg.baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${cfg.key}`,
    },
    body: JSON.stringify({
      model: cfg.model,
      messages: input.messages.map((m) => ({ role: m.role, content: m.text })),
    }),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`model ${res.status}: ${body.slice(0, 300)}`);
  }
  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const text = data.choices?.[0]?.message?.content?.trim() ?? "";
  return { model: cfg.model, text };
}

export function modelStatus() {
  const cfg = config();
  return cfg ? { ready: true, model: cfg.model } : { ready: false, model: "mock" };
}

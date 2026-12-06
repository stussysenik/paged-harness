import type { ChatInput, ChatOutput } from "../session.ts";

const demos: Record<string, string> = {
  hello: [
    "paged harness · mock",
    "",
    "this is one screen = one request",
    "use ← / → to move between screens",
    "long replies scroll inside this pane",
    "",
    "next: set MODEL_BASE_URL + MODEL_NAME + MODEL_KEY for a real model",
  ].join("\n"),
  plan: [
    "plan (mock)",
    "",
    "1. capture request",
    "2. pick adapter (mock / openai-compatible)",
    "3. run model",
    "4. store screen",
    "5. review with arrows",
    "",
    "blocks",
    "- ui: paged screen + keyboard nav",
    "- session: typed screen history",
    "- adapter: swappable backend",
    "- log: status visible, data local",
  ].join("\n"),
  long: Array.from({ length: 40 }, (_, i) =>
    `line ${String(i + 1).padStart(2, "0")} · scroll inside the screen; arrows switch screens`
  ).join("\n"),
};

export async function mockReply(input: ChatInput): Promise<ChatOutput> {
  const last = [...input.messages].reverse().find((m) => m.role === "user");
  const text = last?.text?.trim() ?? "";
  const key = text.toLowerCase();
  const canned = Object.entries(demos).find(([k]) => key.includes(k))?.[1];
  const body =
    canned ??
    [
      "mock adapter",
      "",
      `request: ${text || "(empty)"}`,
      "",
      "notes",
      "- screen stored locally",
      "- adapter boundary ready for real model",
      "- try: hello / plan / any long prompt",
    ].join("\n");
  return { model: "mock", text: body };
}

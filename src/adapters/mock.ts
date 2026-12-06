import type { ChatInput, ChatOutput } from "../session.ts";

export async function mockReply(input: ChatInput): Promise<ChatOutput> {
  const last = [...input.messages].reverse().find((m) => m.role === "user");
  const text = last?.text?.trim() ?? "";
  return {
    model: "mock",
    text: [
      "mock adapter",
      "",
      `received: ${text || "(empty)"}`,
      "",
      "swap to a real model with MODEL_BASE_URL + MODEL_NAME + MODEL_KEY",
    ].join("\n"),
  };
}

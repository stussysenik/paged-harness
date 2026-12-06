export type Role = "user" | "assistant" | "system";

export type Message = {
  role: Role;
  text: string;
  at: string;
};

export type Screen = {
  id: string;
  request: Message;
  response: Message | null;
  status: "pending" | "done" | "error";
};

export type Session = {
  id: string;
  createdAt: string;
  model: string;
  screens: Screen[];
};

export type ChatInput = {
  messages: Message[];
  model?: string;
};

export type ChatOutput = {
  text: string;
  model: string;
};

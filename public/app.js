const state = { screens: [], index: -1, busy: false };

const el = {
  model: document.getElementById("model"),
  index: document.getElementById("index"),
  request: document.getElementById("request"),
  response: document.getElementById("response"),
  status: document.getElementById("status"),
  log: document.getElementById("log"),
  input: document.getElementById("input"),
  send: document.getElementById("send"),
  prev: document.getElementById("prev"),
  next: document.getElementById("next"),
};

function log(msg) { el.log.textContent = msg; }

function current() { return state.screens[state.index] ?? null; }

function render() {
  const total = state.screens.length;
  const s = current();
  el.index.textContent = total ? `${state.index + 1} / ${total}` : "0 / 0";
  el.request.textContent = s?.request.text ?? "no requests yet";
  el.response.textContent = s?.response?.text ?? (s ? "waiting" : "send a request to begin");
  el.status.textContent = s?.status ?? "idle";
  el.status.dataset.state = s?.status ?? "idle";
  el.prev.disabled = state.index <= 0;
  el.next.disabled = state.index < 0 || state.index >= total - 1;
}

function move(dir) {
  const next = state.index + dir;
  if (next < 0 || next >= state.screens.length) return;
  state.index = next;
  render();
}

async function loadStatus() {
  try {
    const res = await fetch("/api/status");
    const data = await res.json();
    el.model.textContent = `model: ${data.model}${data.ready ? "" : " (mock)"}`;
  } catch {
    el.model.textContent = "model: unknown";
  }
}

async function send() {
  const text = el.input.value.trim();
  if (!text || state.busy) return;
  state.busy = true;
  el.send.disabled = true;
  const screen = {
    id: crypto.randomUUID(),
    request: { role: "user", text, at: new Date().toISOString() },
    response: null,
    status: "pending",
  };
  state.screens.push(screen);
  state.index = state.screens.length - 1;
  el.input.value = "";
  log("sending");
  render();
  try {
    const messages = state.screens.flatMap((s) =>
      s.response ? [s.request, s.response] : [s.request]
    );
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || `http ${res.status}`);
    screen.response = { role: "assistant", text: data.text, at: new Date().toISOString() };
    screen.status = "done";
    log(`done · ${data.model}`);
  } catch (err) {
    screen.status = "error";
    screen.response = { role: "assistant", text: String(err.message || err), at: new Date().toISOString() };
    log("error");
  } finally {
    state.busy = false;
    el.send.disabled = false;
    render();
  }
}

el.prev.addEventListener("click", () => move(-1));
el.next.addEventListener("click", () => move(1));
el.send.addEventListener("click", send);
el.input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) send();
});
document.addEventListener("keydown", (e) => {
  if (e.target === el.input) return;
  if (e.key === "ArrowLeft") move(-1);
  if (e.key === "ArrowRight") move(1);
});

loadStatus();
render();

"use client";

import { useEffect, useRef, useState } from "react";

type StepState = "done" | "running" | "pending";

type Message =
  | { id: number; role: "user"; text: string }
  | { id: number; role: "assistant"; text: string; run?: Run };

type Run = {
  name: string;
  steps: { label: string; detail?: string; state: StepState }[];
};

const workflows = ["Weekly report", "Invoice triage", "Onboarding checklist", "Bug digest"];
const recents = [
  "Q4 sales summary",
  "Follow-ups for Friday",
  "Clean up task backlog",
  "Draft release notes",
];
const suggestions = ["Summarize my week", "Triage new invoices", "Draft standup notes"];

const initial: Message[] = [
  {
    id: 1,
    role: "user",
    text: "Run the weekly report workflow and send it to the team channel when it's ready.",
  },
  {
    id: 2,
    role: "assistant",
    text: "On it. I'll pull this week's data, build the summary, and hold it for your approval before posting.",
    run: {
      name: "Weekly report",
      steps: [
        { label: "Collect data", detail: "Tasks, tickets, and calendar · 142 items", state: "done" },
        { label: "Generate summary", detail: "Highlights, blockers, next steps", state: "done" },
        { label: "Review with you", detail: "Waiting for approval", state: "running" },
        { label: "Post to #team-updates", state: "pending" },
      ],
    },
  },
];

const stepStyles: Record<StepState, string> = {
  done: "border-good/40 bg-good/10 text-good",
  running: "border-accent/50 bg-accent-soft text-accent",
  pending: "border-line-strong text-ink-faint",
};

function StepIcon({ state }: { state: StepState }) {
  return (
    <span
      className={`grid size-5 shrink-0 place-items-center rounded-full border text-[10px] ${stepStyles[state]}`}
    >
      {state === "done" ? "✓" : state === "running" ? (
        <span className="size-1.5 animate-pulse rounded-full bg-accent" />
      ) : null}
    </span>
  );
}

function RunCard({ run }: { run: Run }) {
  return (
    <div className="mt-3 rounded-xl border border-line bg-bg/60 p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[11px] text-ink-muted">
            workflow
          </span>
          <span className="text-sm font-medium">{run.name}</span>
        </div>
        <span className="text-xs text-ink-faint">2 of 4 steps</span>
      </div>
      <ol className="space-y-3">
        {run.steps.map((s, i) => (
          <li key={i} className="relative flex gap-3">
            {i < run.steps.length - 1 && (
              <span className="absolute left-[9.5px] top-6 h-[calc(100%-0.5rem)] w-px bg-line" />
            )}
            <StepIcon state={s.state} />
            <div className="min-w-0">
              <p className={`text-sm ${s.state === "pending" ? "text-ink-faint" : "text-ink"}`}>
                {s.label}
              </p>
              {s.detail && <p className="text-xs text-ink-muted">{s.detail}</p>}
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-4 flex gap-2">
        <button className="rounded-md bg-accent px-3 py-1.5 text-xs font-medium text-bg transition-opacity hover:opacity-90">
          Approve &amp; post
        </button>
        <button className="rounded-md border border-line px-3 py-1.5 text-xs text-ink-muted transition-colors hover:border-line-strong hover:text-ink">
          Edit summary
        </button>
      </div>
    </div>
  );
}

export default function Page() {
  const [messages, setMessages] = useState<Message[]>(initial);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    const id = Date.now();
    setMessages((m) => [...m, { id, role: "user", text: trimmed }]);
    setInput("");
    // Placeholder reply: replace with your API call
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          id: id + 1,
          role: "assistant",
          text: "Got it. I'll set that up as a workflow and show you each step before anything is sent.",
        },
      ]);
    }, 700);
  }

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-line bg-surface/60 p-3 md:flex">
        <div className="mb-4 flex items-center gap-2 px-2 pt-1">
          <div className="grid size-10 place-items-center rounded-md bg-accent-soft text-sm font-bold text-accent">
            -/-
          </div>
          <span className="text-2xl ml-3 font-semibold tracking-tight">ZUMII</span>
        </div>

        <button className="mb-5 rounded-lg border border-line px-3 py-2 text-left text-sm text-ink-muted transition-colors hover:border-line-strong hover:bg-surface-2 hover:text-ink">
          + New chat
        </button>

        <p className="mb-2 px-2 text-[11px] font-medium uppercase tracking-wider text-ink-faint">
          Workflows
        </p>
        <ul className="mb-5 space-y-0.5">
          {workflows.map((w, i) => (
            <li key={w}>
              <button
                className={`w-full rounded-md px-2 py-1.5 text-left text-sm transition-colors ${
                  i === 0
                    ? "bg-surface-2 text-ink"
                    : "text-ink-muted hover:bg-surface-2/70 hover:text-ink"
                }`}
              >
                {w}
              </button>
            </li>
          ))}
        </ul>

        <p className="mb-2 px-2 text-[11px] font-medium uppercase tracking-wider text-ink-faint">
          Recent
        </p>
        <ul className="space-y-0.5 overflow-y-auto">
          {recents.map((r) => (
            <li key={r}>
              <button className="w-full truncate rounded-md px-2 py-1.5 text-left text-sm text-ink-muted transition-colors hover:bg-surface-2/70 hover:text-ink">
                {r}
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center gap-2 rounded-lg px-2 py-2">
          <div className="grid size-7 place-items-center rounded-full bg-surface-2 text-xs text-ink-muted">
            JD
          </div>
          <div className="min-w-0 text-sm">
            <p className="truncate">Jamie Dela Cruz</p>
            <p className="text-xs text-ink-faint">Free plan</p>
          </div>
        </div>
      </aside>

      {/* Chat */}
      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-line px-6 py-3">
          <div>
            <h1 className="text-sm font-medium">Weekly report</h1>
            <p className="text-xs text-ink-faint">Workflow run · started 2 min ago</p>
          </div>
          <span className="flex items-center gap-2 rounded-full border border-line px-2.5 py-1 text-xs text-ink-muted">
            <span className="size-1.5 animate-pulse rounded-full bg-accent" />
            Awaiting approval
          </span>
        </header>

        <div className="flex-1 overflow-y-auto px-4 py-6">
          <div className="mx-auto max-w-3xl space-y-6">
            {messages.map((m) =>
              m.role === "user" ? (
                <div key={m.id} className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-br-md bg-surface-2 px-4 py-2.5 text-sm leading-relaxed">
                    {m.text}
                  </div>
                </div>
              ) : (
                <div key={m.id} className="flex gap-3">
                  <div className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-md bg-accent-soft text-xs font-semibold text-accent">
                    F
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm leading-relaxed text-ink">{m.text}</p>
                    {m.run && <RunCard run={m.run} />}
                  </div>
                </div>
              )
            )}
            <div ref={endRef} />
          </div>
        </div>

        {/* Composer */}
        <div className="px-4 pb-5">
          <div className="mx-auto max-w-3xl">
            <div className="mb-2 flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="rounded-full border border-line px-3 py-1 text-xs text-ink-muted transition-colors hover:border-line-strong hover:bg-surface hover:text-ink"
                >
                  {s}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-end gap-2 rounded-2xl border border-line bg-surface p-2 transition-colors focus-within:border-line-strong"
            >
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send(input);
                  }
                }}
                rows={1}
                placeholder="Describe a task or run a workflow…"
                className="max-h-40 flex-1 resize-none bg-transparent px-2 py-1.5 text-sm text-ink outline-none placeholder:text-ink-faint"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="rounded-lg bg-accent px-3.5 py-1.5 text-sm font-medium text-bg transition-opacity hover:opacity-90 disabled:opacity-30"
              >
                Send
              </button>
            </form>
            <p className="mt-2 text-center text-[11px] text-ink-faint">
              Flowbot asks before sending anything on your behalf.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

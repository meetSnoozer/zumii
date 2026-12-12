import Link from "next/link";

const integrations = [
  "Slack", "Notion", "Google Sheets", "GitHub", "Linear",
  "Gmail", "Jira", "Calendar", "Airtable", "Drive",
];

const steps = [
  {
    n: "01",
    title: "Describe the job",
    body: "Tell Flowbot what you want done in plain language. No flowchart editor, no scripting.",
  },
  {
    n: "02",
    title: "Review the plan",
    body: "It lays out every step it will take and which tools it will touch before it runs anything.",
  },
  {
    n: "03",
    title: "Approve and relax",
    body: "Run it now or put it on a schedule. You get asked before anything leaves your workspace.",
  },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
      {children}
    </p>
  );
}

function HeroMock() {
  const steps = [
    { label: "Collect data", detail: "142 items from 3 tools", state: "done" },
    { label: "Generate summary", detail: "Highlights, blockers, next steps", state: "done" },
    { label: "Review with you", detail: "Waiting for approval", state: "running" },
    { label: "Post to #team-updates", state: "pending" },
  ] as const;

  return (
    <div className="relative mx-auto w-full max-w-3xl">
      {/* soft halo behind the window */}
      <div className="absolute -inset-x-10 -inset-y-6 -z-10 rounded-[2rem] bg-accent/[0.05] blur-3xl" />
      <div className="overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-2xl shadow-black/60">
        {/* title bar */}
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="ml-3 text-xs text-ink-faint">Weekly report</span>
          <span className="ml-auto flex items-center gap-1.5 text-xs text-ink-muted">
            <span className="size-1.5 animate-pulse-soft rounded-full bg-accent" />
            Awaiting approval
          </span>
        </div>

        <div className="space-y-5 p-5 sm:p-6">
          <div className="flex justify-end">
            <div className="max-w-[85%] rounded-2xl rounded-br-md bg-surface-2 px-4 py-2.5 text-sm">
              Run the weekly report and post it to the team channel.
            </div>
          </div>

          <div className="flex gap-3">
            <div className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-md bg-accent-soft text-xs font-semibold text-accent">
              F
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm leading-relaxed">
                On it. I&apos;ll build the summary and hold it for your approval first.
              </p>
              <div className="mt-3 rounded-xl border border-line bg-bg/60 p-4">
                <ol className="space-y-3">
                  {steps.map((s, i) => (
                    <li key={s.label} className="relative flex gap-3">
                      {i < steps.length - 1 && (
                        <span className="absolute left-[9.5px] top-6 h-[calc(100%-0.5rem)] w-px bg-line" />
                      )}
                      <span
                        className={`grid size-5 shrink-0 place-items-center rounded-full border text-[10px] ${
                          s.state === "done"
                            ? "border-good/40 bg-good/10 text-good"
                            : s.state === "running"
                            ? "border-accent/50 bg-accent-soft text-accent"
                            : "border-line-strong text-ink-faint"
                        }`}
                      >
                        {s.state === "done" ? "✓" : s.state === "running" ? (
                          <span className="size-1.5 animate-pulse-soft rounded-full bg-accent" />
                        ) : null}
                      </span>
                      <div>
                        <p className={`text-sm ${s.state === "pending" ? "text-ink-faint" : ""}`}>
                          {s.label}
                        </p>
                        {"detail" in s && (
                          <p className="text-xs text-ink-muted">{s.detail}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
                <div className="mt-4 flex gap-2">
                  <span className="rounded-md bg-accent px-3 py-1.5 text-xs font-medium text-bg">
                    Approve &amp; post
                  </span>
                  <span className="rounded-md border border-line px-3 py-1.5 text-xs text-ink-muted">
                    Edit summary
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function WorkflowGraph() {
  const nodes = [
    { x: 20, title: "Trigger", sub: "Fridays · 4:00 PM", dot: "fill-ink-faint" },
    { x: 200, title: "Collect", sub: "Tasks, tickets, calendar", dot: "fill-good" },
    { x: 380, title: "Summarize", sub: "Highlights & blockers", dot: "fill-good" },
    { x: 560, title: "Approve", sub: "You review it", dot: "fill-accent", active: true },
    { x: 740, title: "Post", sub: "#team-updates", dot: "fill-ink-faint" },
  ];

  return (
    <svg viewBox="0 0 900 190" className="w-full" role="img" aria-label="Example workflow: trigger, collect, summarize, approve, post">
      {nodes.slice(0, -1).map((n, i) => (
        <line
          key={i}
          x1={n.x + 140}
          y1={95}
          x2={nodes[i + 1].x}
          y2={95}
          strokeDasharray="4 6"
          className="animate-flow stroke-line-strong"
          strokeWidth={1.5}
        />
      ))}
      {nodes.map((n) => (
        <g key={n.title}>
          <rect
            x={n.x}
            y={55}
            width={140}
            height={80}
            rx={14}
            className={`fill-surface ${n.active ? "stroke-accent/60" : "stroke-line-strong"}`}
            strokeWidth={1.5}
          />
          <circle cx={n.x + 20} cy={78} r={4} className={`${n.dot} ${n.active ? "animate-pulse-soft" : ""}`} />
          <text x={n.x + 32} y={82} className="fill-ink text-[13px] font-medium">
            {n.title}
          </text>
          <text x={n.x + 20} y={108} className="fill-ink-faint text-[11px]">
            {n.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function Landing() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-line/70 bg-bg/70 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
          <Link href="/" className="flex items-center gap-2">
            {/*
            <span className="grid size-10 place-items-center rounded-md bg-accent-soft text-xl font-semibold text-accent">
              -/-
            </span>
             */}
            
            <span className="text-4xl font-semibold tracking-tight ml-2">ZUMII</span>
          </Link>
          <nav className="hidden items-center gap-7 text-sm text-ink-muted md:flex">
            <a href="#features" className="transition-colors hover:text-ink">Features</a>
            <a href="#how" className="transition-colors hover:text-ink">How it works</a>
            <a href="#integrations" className="transition-colors hover:text-ink">Integrations</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/chat" className="hidden px-3 py-1.5 text-sm text-ink-muted transition-colors hover:text-ink sm:block">
              Log in
            </Link>
            <Link href="/chat" className="rounded-md bg-accent px-3.5 py-1.5 text-sm font-medium text-bg transition-opacity hover:opacity-90">
              Get started
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="bg-grid absolute inset-0 -z-10 opacity-[0.35] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
          <div className="mx-auto max-w-6xl px-5 pb-24 pt-20 text-center sm:pt-28">
            <div
              className="animate-fade-up mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface/70 px-3 py-1 text-xs text-ink-muted"
            >
              <span className="size-1.5 animate-pulse-soft rounded-full bg-accent" />
              Now in early access
            </div>

            <h1
              className="animate-fade-up mx-auto max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl"
              style={{ animationDelay: "80ms" }}
            >
              Your workflows,{" "}
              <span className="bg-gradient-to-b from-ink to-ink-muted bg-clip-text text-transparent">
                running quietly
              </span>{" "}
              in the background.
            </h1>

            <p
              className="animate-fade-up mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
              style={{ animationDelay: "160ms" }}
            >
              Flowbot is a chat assistant that builds and runs your repetitive work for you.
              Describe the task, check the plan, and let it handle the rest.
            </p>

            <div
              className="animate-fade-up mt-9 flex flex-wrap items-center justify-center gap-3"
              style={{ animationDelay: "240ms" }}
            >
              <Link href="/chat" className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90">
                Start for free
              </Link>
              <a href="#how" className="rounded-lg border border-line-strong px-5 py-2.5 text-sm text-ink-muted transition-colors hover:bg-surface hover:text-ink">
                See how it works
              </a>
            </div>
            <p className="animate-fade-up mt-4 text-xs text-ink-faint" style={{ animationDelay: "300ms" }}>
              No credit card required
            </p>

            <div className="animate-fade-up mt-16" style={{ animationDelay: "380ms" }}>
              <HeroMock />
            </div>
          </div>
        </section>

        {/* Integrations marquee */}
        <section id="integrations" className="border-y border-line py-10">
          <p className="mb-6 text-center text-xs uppercase tracking-[0.18em] text-ink-faint">
            Works with the tools you already use
          </p>
          <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
            <div className="animate-marquee flex w-max">
              {[...integrations, ...integrations].map((name, i) => (
                <span
                  key={i}
                  className="mr-3 rounded-full border border-line bg-surface px-5 py-2 text-sm text-ink-muted"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Workflow graph */}
        <section className="mx-auto max-w-6xl px-5 py-24">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Visible by design</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              See exactly what it&apos;s about to do
            </h2>
            <p className="mt-4 text-ink-muted">
              Every workflow is a clear chain of steps. You can read it, edit it,
              and stop it at any point. Nothing runs in the dark.
            </p>
          </div>
          <div className="mt-12 overflow-x-auto rounded-2xl border border-line bg-surface/60 p-4 sm:p-8">
            <div className="min-w-[640px]">
              <WorkflowGraph />
            </div>
          </div>
        </section>

        {/* Features bento */}
        <section id="features" className="mx-auto max-w-6xl px-5 pb-24">
          <div className="mb-12 max-w-2xl">
            <Eyebrow>Features</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Built to be trusted with real work
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-6">
            <div className="rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong md:col-span-4">
              <p className="text-sm font-medium">Describe it, don&apos;t build it</p>
              <p className="mt-1 max-w-md text-sm text-ink-muted">
                Skip the drag-and-drop canvas. Write what you need and Flowbot turns it
                into a workflow you can reuse.
              </p>
              <div className="mt-6 rounded-xl border border-line bg-bg/60 p-4 font-mono text-xs leading-relaxed text-ink-muted">
                <span className="text-accent">›</span> every friday, gather the week&apos;s closed
                tickets, summarize them, and ask me before posting to #team-updates
                <span className="ml-1 inline-block h-3 w-1.5 translate-y-0.5 animate-pulse-soft bg-accent" />
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong md:col-span-2">
              <p className="text-sm font-medium">Approval gates</p>
              <p className="mt-1 text-sm text-ink-muted">
                Anything that sends, posts, or deletes waits for your okay.
              </p>
              <div className="mt-6 flex gap-2">
                <span className="rounded-md bg-accent px-3 py-1.5 text-xs font-medium text-bg">Approve</span>
                <span className="rounded-md border border-line px-3 py-1.5 text-xs text-ink-muted">Review</span>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong md:col-span-2">
              <p className="text-sm font-medium">Runs on a schedule</p>
              <p className="mt-1 text-sm text-ink-muted">
                Daily, weekly, or when something changes. Set it once.
              </p>
              <p className="mt-6 inline-block rounded-md bg-surface-2 px-2.5 py-1 font-mono text-xs text-ink-muted">
                0 16 * * FRI
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong md:col-span-2">
              <p className="text-sm font-medium">Full run history</p>
              <p className="mt-1 text-sm text-ink-muted">
                Every step, input, and output is logged so you can trace what happened.
              </p>
              <div className="mt-6 space-y-1.5">
                {["Success", "Success", "Needs review"].map((s, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-ink-muted">
                    <span className={`size-1.5 rounded-full ${s === "Success" ? "bg-good" : "bg-warn"}`} />
                    Run #{104 - i} · {s}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong md:col-span-2">
              <p className="text-sm font-medium">Connects to your stack</p>
              <p className="mt-1 text-sm text-ink-muted">
                Plug in your tools once and use them from any workflow.
              </p>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {["Slack", "Notion", "GitHub", "Sheets"].map((t) => (
                  <span key={t} className="rounded-md border border-line px-2 py-1 text-xs text-ink-muted">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="border-t border-line bg-surface/40">
          <div className="mx-auto max-w-6xl px-5 py-24">
            <div className="mb-14 max-w-2xl">
              <Eyebrow>How it works</Eyebrow>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                From a sentence to a finished job
              </h2>
            </div>
            <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
              {steps.map((s) => (
                <div key={s.n} className="bg-bg p-8">
                  <span className="font-mono text-xs text-accent">{s.n}</span>
                  <h3 className="mt-4 text-lg font-medium">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-6xl px-5 py-24">
          <div className="relative overflow-hidden rounded-3xl border border-line-strong bg-surface px-6 py-16 text-center sm:px-12">
            <div className="absolute inset-x-0 top-0 -z-0 h-40 bg-[radial-gradient(60%_100%_at_50%_0%,#c9a27a14,transparent)]" />
            <h2 className="relative mx-auto max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Give your repetitive work to someone who never gets tired
            </h2>
            <p className="relative mx-auto mt-4 max-w-md text-ink-muted">
              Set up your first workflow in a few minutes.
            </p>
            <div className="relative mt-8 flex justify-center gap-3">
              <Link href="/chat" className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90">
                Start for free
              </Link>
              <a href="#features" className="rounded-lg border border-line-strong px-5 py-2.5 text-sm text-ink-muted transition-colors hover:bg-surface-2 hover:text-ink">
                Explore features
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-ink-faint sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="grid size-5 place-items-center rounded bg-accent-soft text-[10px] font-semibold text-accent">F</span>
            <span>© 2026 Flowbot</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-ink-muted">Privacy</a>
            <a href="#" className="transition-colors hover:text-ink-muted">Terms</a>
            <a href="#" className="transition-colors hover:text-ink-muted">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

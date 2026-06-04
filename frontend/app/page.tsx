"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [api, setApi] = useState<"checking" | "ok" | "down">("checking");

  useEffect(() => {
    fetch("/api/health")
      .then((r) => (r.ok ? setApi("ok") : setApi("down")))
      .catch(() => setApi("down"));
  }, []);

  return (
    <main className="wrap">
      <span className="tag">Fork · Configure · Ship</span>

      <h1>
        nextjs<span className="slash">/</span>fastapi
        <br />
        kit
      </h1>

      <p className="lede">
        An opinionated full-stack starter wired the way you actually ship: a typed
        Next.js front end, a FastAPI back end, Docker, CI, and agent config that works
        across Claude Code, Cursor, Codex, and Gemini. Fork it and you are coding features,
        not boilerplate.
      </p>

      <div className="stack">
        <span className="chip">
          <b>Next.js</b> App Router
        </span>
        <span className="chip">
          <b>FastAPI</b> + Pydantic
        </span>
        <span className="chip">
          <b>Docker</b> Compose
        </span>
        <span className="chip">
          <b>GitHub</b> Actions CI
        </span>
        <span className="chip">
          <b>Agent</b> ready
        </span>
      </div>

      <div className="terminal">
        <div className="bar">
          <span className="dot" />
          <span className="dot" />
          <span className="dot" />
        </div>
        <pre>
          <span className="c"># 1. fork, then clone your copy</span>
          {"\n"}
          <span className="p">$</span> git clone https://github.com/&lt;you&gt;/nextjs-fastapi-kit.git
          {"\n"}
          <span className="p">$</span> cd nextjs-fastapi-kit
          {"\n\n"}
          <span className="c"># 2. one command, full stack up</span>
          {"\n"}
          <span className="p">$</span> docker compose up
          {"\n\n"}
          <span className="c"># front end :3000 · API + docs :8000/docs</span>
        </pre>
      </div>

      <div className="grid">
        <div className="cell">
          <h3>
            <span>01</span> Typed end to end
          </h3>
          <p>Next.js + TypeScript talking to a Pydantic-validated FastAPI. Rewrites proxy the API in dev — no CORS headaches.</p>
        </div>
        <div className="cell">
          <h3>
            <span>02</span> Runs on clone
          </h3>
          <p>A live health check and a tiny items CRUD ship in the box, so the stack is green the moment you start.</p>
        </div>
        <div className="cell">
          <h3>
            <span>03</span> CI from day one
          </h3>
          <p>GitHub Actions runs backend tests and a frontend build on every push. No setup ceremony.</p>
        </div>
        <div className="cell">
          <h3>
            <span>04</span> Agent native
          </h3>
          <p>CLAUDE.md and AGENTS.md ship project conventions to your AI tools so generated code fits the kit.</p>
        </div>
      </div>

      <div className="status">
        <span className="live" />
        backend /api/health:{" "}
        {api === "checking" ? "checking…" : api === "ok" ? "ok" : "not running (start the API)"}
      </div>

      <footer>MIT licensed. Built to be forked.</footer>
    </main>
  );
}

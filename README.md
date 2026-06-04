# nextjs-fastapi-kit

> **Fork it and ship.** An opinionated full-stack starter — typed **Next.js** front end, **FastAPI** back end, **Docker Compose**, **GitHub Actions CI**, and **agent config** that works across Claude Code, Cursor, Codex CLI, and Gemini CLI. The stack is green the moment you clone.

## Quickstart

```bash
# Fork on GitHub, then:
git clone https://github.com/<you>/nextjs-fastapi-kit.git
cd nextjs-fastapi-kit
docker compose up
```

- Front end → http://localhost:3000
- API + interactive docs → http://localhost:8000/docs

The landing page pings `/api/health` and shows the backend status live, so you know the
whole stack is wired correctly on first run.

## Run without Docker

```bash
# backend
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload

# frontend (new terminal)
cd frontend
npm install
npm run dev
```

## What's inside

```
frontend/            Next.js App Router + TypeScript
  app/page.tsx       Landing page with a live backend health check
  next.config.js     Rewrites /api/* to the FastAPI backend (no CORS pain in dev)
backend/             FastAPI + Pydantic
  app/main.py        App + CORS + router wiring
  app/routers/       health + a tiny items CRUD example
  tests/             pytest suite (runs in CI)
docker-compose.yml   Whole stack, one command
.github/workflows/   CI: backend tests + frontend build on every push
CLAUDE.md / AGENTS.md  Project conventions for AI coding agents
```

## Agent-ready

Open the repo in any supported tool and the project conventions in `CLAUDE.md` /
`AGENTS.md` keep generated code consistent: typed components, Pydantic-validated
endpoints, a test per route, and `/api/*` wiring.

## Tests

```bash
cd backend && pytest -q
```

## License

MIT — see [LICENSE](LICENSE).

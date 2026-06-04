# AGENTS.md (Codex CLI / cross-tool)

You are working in the nextjs-fastapi-kit full-stack project. Conventions:

- Frontend: Next.js (App Router) + TypeScript in `frontend/`. Keep components typed.
- Backend: FastAPI + Pydantic in `backend/app/`. Add routers under `backend/app/routers/`.
- The frontend talks to the backend via `/api/*` (proxied by next.config.js rewrites in dev).
- Validate all request/response shapes with Pydantic models on the backend.
- Add a pytest test for every new backend endpoint (see backend/tests/).
- Run `docker compose up` to bring up the whole stack.
- Keep CORS and secrets configuration out of source; use environment variables.

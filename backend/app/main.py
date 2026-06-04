"""FastAPI application entrypoint."""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .routers import health, items

app = FastAPI(title="nextjs-fastapi-kit API", version="0.1.0")

# CORS: allow the Next.js dev server by default. Tighten for production.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(items.router)


@app.get("/")
def root():
    return {"name": "nextjs-fastapi-kit", "docs": "/docs"}

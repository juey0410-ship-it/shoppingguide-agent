from fastapi import FastAPI

from agent_service.api.router import api_router
from agent_service.core.config import get_settings

settings = get_settings()

app = FastAPI(
    title="Mall Agent Service",
    description="Agent orchestration API for the mall assistant.",
    version="0.1.0",
)
app.include_router(api_router, prefix="/api/v1")


@app.get("/", include_in_schema=False)
def root() -> dict[str, str]:
    return {
        "service": settings.app_name,
        "docs": "/docs",
    }

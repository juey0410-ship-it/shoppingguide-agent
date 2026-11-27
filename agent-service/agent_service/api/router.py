from fastapi import APIRouter, HTTPException

from agent_service.core.config import get_settings
from agent_service.models.chat import ChatRequest, ChatResponse
from agent_service.services.agent_runtime import run_agent

api_router = APIRouter()
settings = get_settings()


@api_router.get("/health", tags=["system"])
def health_check() -> dict[str, str | bool]:
    return {
        "status": "ok",
        "service": "agent-service",
        "sdk": "openai-agents",
        "model": settings.openai_model,
        "configured": bool(settings.openai_api_key),
    }


@api_router.post("/chat", response_model=ChatResponse, tags=["agent"])
async def chat(request: ChatRequest) -> ChatResponse:
    if not settings.openai_api_key:
        raise HTTPException(
            status_code=503,
            detail="OPENAI_API_KEY is not configured",
        )

    output = await run_agent(request.message)
    return ChatResponse(output=output)

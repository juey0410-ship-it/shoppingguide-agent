from functools import lru_cache
from pathlib import Path

from pydantic import AliasChoices, Field
from pydantic_settings import BaseSettings, SettingsConfigDict

SERVICE_DIR = Path(__file__).resolve().parents[2]


class Settings(BaseSettings):
    app_name: str = "agent-service"
    host: str = "127.0.0.1"
    port: int = 8001
    mall_service_url: str = "http://127.0.0.1:8002"
    openai_model: str = "gpt-5-mini"
    openai_api_key: str | None = Field(
        default=None,
        validation_alias=AliasChoices("OPENAI_API_KEY", "AGENT_OPENAI_API_KEY"),
    )

    model_config = SettingsConfigDict(
        env_file=SERVICE_DIR / ".env",
        env_prefix="AGENT_",
        extra="ignore",
    )


@lru_cache
def get_settings() -> Settings:
    return Settings()

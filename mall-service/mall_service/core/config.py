from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

SERVICE_DIR = Path(__file__).resolve().parents[2]


class Settings(BaseSettings):
    app_name: str = "mall-service"
    host: str = "127.0.0.1"
    port: int = 8002

    model_config = SettingsConfigDict(
        env_file=SERVICE_DIR / ".env",
        env_prefix="MALL_",
        extra="ignore",
    )


@lru_cache
def get_settings() -> Settings:
    return Settings()

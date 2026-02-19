from pathlib import Path

from pydantic import Field
from pydantic_settings import BaseSettings

ENV_FILE = Path(__file__).resolve().parent / ".env"


class Settings(BaseSettings):
    database_url: str = Field(default="sqlite:///./auth.db")
    jwt_secret: str = Field(default="poc-secret-change-in-production")
    jwt_algorithm: str = Field(default="HS256")
    jwt_expiry_minutes: int = Field(default=30)

    model_config = {
        "env_file": ENV_FILE if ENV_FILE.exists() else None,
        "extra": "ignore",
    }


settings = Settings()

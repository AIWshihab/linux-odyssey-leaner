from pydantic_settings import BaseSettings
from pathlib import Path


class Settings(BaseSettings):
    app_name: str = "Linux Odyssey"
    app_version: str = "1.0.0"
    database_url: str = "sqlite:///./data/linux_odyssey.db"
    secret_key: str = "linux-odyssey-local-secret-change-me"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 60 * 24 * 7  # 7 days
    debug: bool = True

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


settings = Settings()

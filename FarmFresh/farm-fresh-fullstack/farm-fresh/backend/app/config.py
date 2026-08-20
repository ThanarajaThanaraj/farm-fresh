from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    # Defaults to the MySQL database created by setup_mysql.sql. Override
    # via .env — e.g. use "sqlite:///./farm_fresh.db" for zero-setup dev
    # without a MySQL server.
    database_url: str = "mysql+pymysql://farmfresh_user:FarmFresh%402026@localhost:3306/farm_fresh"

    jwt_secret_key: str = "change-this-secret-key-in-production"
    jwt_algorithm: str = "HS256"
    jwt_expire_minutes: int = 60 * 24 * 7  # 7 days

    cors_origins: str = "http://localhost:5173"

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    @property
    def cors_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


settings = Settings()

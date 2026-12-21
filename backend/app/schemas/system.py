from pydantic import BaseModel


class HealthResponse(BaseModel):
    """Response payload for GET /api/v1/health."""

    status: str
    application: str
    version: str
    database: str | None = None


class SystemInfoResponse(BaseModel):
    """Response payload for GET /api/v1/system/info."""

    application: str
    version: str
    environment: str
    api_version: str
    database_connected: bool
    database_error: str | None = None
    ai_services_status: str

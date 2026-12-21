from fastapi import APIRouter

from app.core.config import settings
from app.database.session import check_database_connection
from app.schemas.system import SystemInfoResponse

router = APIRouter()


@router.get("/system/info", response_model=SystemInfoResponse, tags=["System"])
def system_info() -> SystemInfoResponse:
    """Return runtime metadata and live PostgreSQL connectivity status."""
    db_connected, db_error = check_database_connection()
    return SystemInfoResponse(
        application=settings.APP_NAME,
        version=settings.APP_VERSION,
        environment=settings.ENVIRONMENT,
        api_version="v1",
        database_connected=db_connected,
        database_error=db_error,
        ai_services_status="planned (Stage 2+)",
    )

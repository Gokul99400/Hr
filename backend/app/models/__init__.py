"""SQLAlchemy ORM model registry.

Import every future model module here so Alembic autogenerate discovers it
via ``app.database.base.Base.metadata``. No business models are defined in
Stage 1.
"""

from app.database.base import Base

__all__ = ["Base"]

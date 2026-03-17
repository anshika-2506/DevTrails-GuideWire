from __future__ import annotations

from typing import Any

from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase

from app.core.config import get_settings


class Database:
    def __init__(self) -> None:
        self.client: AsyncIOMotorClient | None = None
        self.db: AsyncIOMotorDatabase | None = None
        self.connected = False

    async def connect(self) -> None:
        settings = get_settings()
        try:
            self.client = AsyncIOMotorClient(settings.mongodb_uri, serverSelectionTimeoutMS=1500)
            await self.client.admin.command("ping")
            self.db = self.client[settings.mongodb_db_name]
            self.connected = True
        except Exception:
            self.client = None
            self.db = None
            self.connected = False

    async def disconnect(self) -> None:
        if self.client:
            self.client.close()
        self.client = None
        self.db = None
        self.connected = False

    def collection(self, name: str) -> Any:
        if not self.connected or self.db is None:
            return None
        return self.db[name]


database = Database()

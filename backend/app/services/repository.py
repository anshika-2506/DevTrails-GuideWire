from __future__ import annotations

from datetime import datetime, timedelta, timezone
from typing import Any

from app.db.database import database
from app.db.mock_store import mock_store


class Repository:
    async def get_user_by_email(self, email: str) -> dict[str, Any] | None:
        if database.connected:
            return await database.collection("users").find_one({"email": email}, {"_id": 0})
        return mock_store.get_user_by_email(email)

    async def get_user_by_id(self, user_id: str) -> dict[str, Any] | None:
        if database.connected:
            return await database.collection("users").find_one({"id": user_id}, {"_id": 0})
        return mock_store.get_user_by_id(user_id)

    async def create_user(self, user: dict[str, Any]) -> dict[str, Any]:
        if database.connected:
            await database.collection("users").insert_one(user)
            return user
        return mock_store.insert_user(user)

    async def get_subscription(self, user_id: str) -> dict[str, Any] | None:
        if database.connected:
            return await database.collection("subscriptions").find_one({"user_id": user_id}, {"_id": 0})
        return mock_store.get_subscription(user_id)

    async def upsert_subscription(self, user_id: str, subscription: dict[str, Any]) -> dict[str, Any]:
        if database.connected:
            await database.collection("subscriptions").update_one(
                {"user_id": user_id}, {"$set": subscription}, upsert=True
            )
            return subscription
        return mock_store.upsert_subscription(subscription)

    async def list_claims_for_user(self, user_id: str) -> list[dict[str, Any]]:
        if database.connected:
            cursor = database.collection("claims").find({"user_id": user_id}, {"_id": 0}).sort("created_at", -1)
            return await cursor.to_list(length=50)
        return mock_store.list_claims_for_user(user_id)

    async def create_claim(self, claim: dict[str, Any]) -> dict[str, Any]:
        if database.connected:
            await database.collection("claims").insert_one(claim)
            return claim
        return mock_store.create_claim(claim)

    async def list_notifications(self, user_id: str) -> list[dict[str, Any]]:
        if database.connected:
            cursor = database.collection("notifications").find({"user_id": {"$in": [user_id, "all"]}}, {"_id": 0})
            return await cursor.to_list(length=20)
        return mock_store.list_notifications(user_id)

    async def seed_database(self) -> None:
        if not database.connected:
            return
        users = database.collection("users")
        if await users.count_documents({}) > 0:
            return

        seed = mock_store.data
        for collection_name in ["users", "subscriptions", "claims", "notifications"]:
            docs = seed[collection_name]
            if collection_name == "notifications":
                docs = [{**item, "user_id": "all"} for item in docs]
            await database.collection(collection_name).insert_many(docs)

        await database.collection("system").insert_one(
            {
                "id": "system_analytics",
                "earnings_series": seed["earnings_series"],
                "risk_history": seed["risk_history"],
                "admin_metrics": seed["admin_metrics"],
                "updated_at": datetime.now(timezone.utc).isoformat(),
                "expires_at": (datetime.now(timezone.utc) + timedelta(days=365)).isoformat(),
            }
        )

    async def get_system_analytics(self) -> dict[str, Any]:
        if database.connected:
            analytics = await database.collection("system").find_one({"id": "system_analytics"}, {"_id": 0})
            if analytics:
                return analytics
        return {
            "earnings_series": mock_store.data["earnings_series"],
            "risk_history": mock_store.data["risk_history"],
            "admin_metrics": mock_store.data["admin_metrics"],
        }


repository = Repository()

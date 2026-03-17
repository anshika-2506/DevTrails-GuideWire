from __future__ import annotations

from copy import deepcopy
from datetime import datetime, timedelta, timezone
from random import Random
from typing import Any

from app.core.security import get_password_hash


def _iso_now() -> str:
    return datetime.now(timezone.utc).isoformat()


def build_seed_data() -> dict[str, Any]:
    rng = Random(42)
    now = datetime.now(timezone.utc)
    user_id = "usr_001"
    admin_id = "adm_001"

    claims = []
    conditions = [
        ("Rain surge", "rain", "approved", 540, "Bengaluru"),
        ("Heatwave lock", "heat", "processing", 320, "Hyderabad"),
        ("PM2.5 alert", "pollution", "triggered", 610, "Delhi"),
    ]
    for index, (title, peril, status, payout, city) in enumerate(conditions, start=1):
        claims.append(
            {
                "id": f"clm_{index:03d}",
                "user_id": user_id,
                "title": title,
                "peril": peril,
                "status": status,
                "payout_amount": payout,
                "city": city,
                "created_at": (now - timedelta(days=7 - index)).isoformat(),
                "trigger_source": "OpenWeather" if index != 2 else "Gov Alert Feed",
                "confidence": round(0.7 + index * 0.08, 2),
                "fraud_flags": [] if index != 2 else ["location drift"],
                "timeline": [
                    {"label": "Policy active", "completed": True},
                    {"label": "Trigger validated", "completed": True},
                    {"label": "Fraud scan", "completed": status != "triggered"},
                    {"label": "Payout released", "completed": status == "approved"},
                ],
            }
        )

    earnings_series = []
    for week in range(8):
        base = 6200 + rng.randint(-1000, 900)
        protected = int(base * rng.uniform(0.72, 0.88))
        earnings_series.append(
            {"label": f"W{week + 1}", "earnings": base, "protected": protected, "claims": rng.randint(0, 2)}
        )

    risk_history = []
    for day in ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]:
        risk_history.append(
            {"day": day, "weather": rng.randint(30, 92), "heat": rng.randint(35, 89), "pollution": rng.randint(20, 94)}
        )

    notifications = [
        {"id": "ntf_001", "title": "Rain surge expected", "body": "Higher chance of delivery disruption tomorrow 2 PM to 8 PM.", "level": "warning", "created_at": _iso_now()},
        {"id": "ntf_002", "title": "Policy renewed", "body": "Your weekly cover auto-renewed with a premium of Rs 149.", "level": "success", "created_at": _iso_now()},
        {"id": "ntf_003", "title": "Claim auto-triggered", "body": "A pollution event crossed payout threshold in your zone.", "level": "info", "created_at": _iso_now()},
    ]

    subscriptions = [
        {
            "id": "sub_001",
            "user_id": user_id,
            "plan_name": "Urban Shield Pro",
            "weekly_premium": 149,
            "coverage_amount": 2800,
            "platform": "Swiggy",
            "city": "Bengaluru",
            "status": "active",
            "risk_score": 78,
            "active_perils": ["rain", "heat", "pollution", "curfew"],
            "started_at": (now - timedelta(days=5)).isoformat(),
            "renewal_at": (now + timedelta(days=2)).isoformat(),
            "payout_speed_minutes": 8,
        }
    ]

    users = [
        {
            "id": user_id,
            "name": "Rohit Sharma",
            "email": "rohit@pulsecover.ai",
            "password_hash": get_password_hash("demo1234"),
            "role": "user",
            "city": "Bengaluru",
            "platform": "Swiggy",
            "vehicle_type": "bike",
            "avg_weekly_income": 7000,
            "home_lat": 12.9716,
            "home_lng": 77.5946,
        },
        {
            "id": admin_id,
            "name": "Aisha Khan",
            "email": "admin@pulsecover.ai",
            "password_hash": get_password_hash("admin1234"),
            "role": "admin",
            "city": "Mumbai",
            "platform": "Operations",
            "vehicle_type": "n/a",
            "avg_weekly_income": 0,
            "home_lat": 19.076,
            "home_lng": 72.8777,
        },
    ]

    admin_metrics = {
        "active_policies": 2841,
        "claims_processed": 912,
        "fraud_alerts": 37,
        "payout_volume": 1248000,
        "conversion_rate": 18.6,
        "loss_ratio": 42.3,
        "portfolio_mix": [
            {"name": "Rain", "value": 38},
            {"name": "Heat", "value": 24},
            {"name": "Pollution", "value": 21},
            {"name": "Curfew", "value": 17},
        ],
        "city_exposure": [
            {"city": "Bengaluru", "users": 780, "risk": 72},
            {"city": "Delhi", "users": 520, "risk": 81},
            {"city": "Mumbai", "users": 690, "risk": 69},
            {"city": "Hyderabad", "users": 412, "risk": 63},
        ],
        "fraud_cases": [
            {"id": "FR-201", "worker": "Arjun", "reason": "GPS mismatch", "severity": "high"},
            {"id": "FR-199", "worker": "Neha", "reason": "Duplicate payout pattern", "severity": "medium"},
            {"id": "FR-193", "worker": "Kabir", "reason": "Impossible travel speed", "severity": "high"},
        ],
    }

    return {
        "users": users,
        "subscriptions": subscriptions,
        "claims": claims,
        "notifications": notifications,
        "earnings_series": earnings_series,
        "risk_history": risk_history,
        "admin_metrics": admin_metrics,
    }


class MockStore:
    def __init__(self) -> None:
        self.reset()

    def reset(self) -> None:
        self.data = build_seed_data()

    def get_user_by_email(self, email: str) -> dict[str, Any] | None:
        return next((deepcopy(item) for item in self.data["users"] if item["email"] == email), None)

    def get_user_by_id(self, user_id: str) -> dict[str, Any] | None:
        return next((deepcopy(item) for item in self.data["users"] if item["id"] == user_id), None)

    def insert_user(self, user: dict[str, Any]) -> dict[str, Any]:
        self.data["users"].append(deepcopy(user))
        return deepcopy(user)

    def list_claims_for_user(self, user_id: str) -> list[dict[str, Any]]:
        return deepcopy([claim for claim in self.data["claims"] if claim["user_id"] == user_id])

    def list_notifications(self, user_id: str) -> list[dict[str, Any]]:
        return deepcopy(self.data["notifications"])

    def get_subscription(self, user_id: str) -> dict[str, Any] | None:
        return next((deepcopy(item) for item in self.data["subscriptions"] if item["user_id"] == user_id), None)

    def upsert_subscription(self, subscription: dict[str, Any]) -> dict[str, Any]:
        for index, item in enumerate(self.data["subscriptions"]):
            if item["user_id"] == subscription["user_id"]:
                self.data["subscriptions"][index] = deepcopy(subscription)
                return deepcopy(subscription)
        self.data["subscriptions"].append(deepcopy(subscription))
        return deepcopy(subscription)

    def create_claim(self, claim: dict[str, Any]) -> dict[str, Any]:
        self.data["claims"].insert(0, deepcopy(claim))
        return deepcopy(claim)


mock_store = MockStore()

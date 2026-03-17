from __future__ import annotations

from datetime import datetime, timedelta, timezone
from uuid import uuid4

from fastapi import APIRouter, HTTPException, Query, status

from app.core.security import create_access_token, get_password_hash, verify_password
from app.schemas.admin import AdminDashboardResponse
from app.schemas.auth import AuthResponse, UserLogin, UserRegister, UserResponse
from app.schemas.claims import ClaimResponse, ClaimTriggerRequest
from app.schemas.common import MessageResponse
from app.schemas.dashboard import DashboardResponse
from app.schemas.insurance import QuoteRequest, QuoteResponse, SubscriptionRequest, SubscriptionResponse
from app.services.fraud import detect_fraud_flags
from app.services.ml import risk_engine
from app.services.repository import repository
from app.services.weather import weather_service


router = APIRouter()


def _map_user(user: dict) -> UserResponse:
    return UserResponse(
        id=user["id"],
        name=user["name"],
        email=user["email"],
        role=user["role"],
        city=user["city"],
        platform=user["platform"],
        vehicle_type=user["vehicle_type"],
        avg_weekly_income=user["avg_weekly_income"],
    )


@router.get("/health", response_model=MessageResponse)
async def healthcheck() -> MessageResponse:
    return MessageResponse(message="PulseCover API is healthy")


@router.post("/auth/register", response_model=AuthResponse, status_code=status.HTTP_201_CREATED)
async def register(payload: UserRegister) -> AuthResponse:
    existing = await repository.get_user_by_email(payload.email)
    if existing:
        raise HTTPException(status_code=409, detail="User already exists")
    user = {
        "id": f"usr_{uuid4().hex[:8]}",
        "name": payload.name,
        "email": payload.email,
        "password_hash": get_password_hash(payload.password),
        "role": "user",
        "city": payload.city,
        "platform": payload.platform,
        "vehicle_type": payload.vehicle_type,
        "avg_weekly_income": payload.avg_weekly_income,
        "home_lat": 12.9716,
        "home_lng": 77.5946,
    }
    saved = await repository.create_user(user)
    return AuthResponse(access_token=create_access_token(saved["id"]), user=_map_user(saved))


@router.post("/auth/login", response_model=AuthResponse)
async def login(payload: UserLogin) -> AuthResponse:
    user = await repository.get_user_by_email(payload.email)
    if not user or not verify_password(payload.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    return AuthResponse(access_token=create_access_token(user["id"]), user=_map_user(user))


@router.get("/weather/risk")
async def weather_risk(city: str = Query(default="Bengaluru")) -> dict:
    return await weather_service.get_city_weather(city)


@router.post("/insurance/quote", response_model=QuoteResponse)
async def get_quote(payload: QuoteRequest) -> QuoteResponse:
    weather = await weather_service.get_city_weather(payload.city)
    enabled_perils = [
        value for value in [payload.include_rain, payload.include_heat, payload.include_pollution, payload.include_curfew] if value
    ]
    disruption_index = min(100, int(weather["risk_score"] * 0.5 + payload.risk_tolerance * 0.25 + payload.hours_per_day * 2.2 + len(enabled_perils) * 4))
    prediction = risk_engine.predict(
        rainfall=weather["rainfall_mm"],
        temperature=weather["temperature_c"],
        aqi=weather["aqi"],
        hours_per_day=payload.hours_per_day,
        coverage_amount=payload.coverage_amount,
        weekly_income=payload.weekly_income,
        disruption_index=disruption_index,
    )
    premium = round(max(79, prediction.premium_multiplier * 48), 2)
    selected = [
        ("Rain guard", payload.include_rain, 0.26),
        ("Heat shield", payload.include_heat, 0.18),
        ("Air quality rider", payload.include_pollution, 0.22),
        ("Curfew cover", payload.include_curfew, 0.14),
    ]
    breakdown = [{"label": label, "value": round(premium * ratio, 2)} for label, enabled, ratio in selected if enabled]
    breakdown.append({"label": "AI risk adjustment", "value": round(premium * 0.2, 2)})
    return QuoteResponse(
        weekly_premium=premium,
        risk_score=prediction.risk_score,
        payout_probability=prediction.payout_probability,
        recommended_plan="Urban Shield Pro" if prediction.risk_score >= 70 else "Starter Flex",
        weather_risk=weather,
        premium_breakdown=breakdown,
    )


@router.post("/insurance/subscribe", response_model=SubscriptionResponse)
async def subscribe(payload: SubscriptionRequest) -> SubscriptionResponse:
    quote = await get_quote(payload)
    active_perils = [
        peril
        for peril, enabled in {
            "rain": payload.include_rain,
            "heat": payload.include_heat,
            "pollution": payload.include_pollution,
            "curfew": payload.include_curfew,
        }.items()
        if enabled
    ]
    subscription = {
        "id": f"sub_{uuid4().hex[:8]}",
        "user_id": payload.user_id,
        "plan_name": quote.recommended_plan,
        "weekly_premium": quote.weekly_premium,
        "coverage_amount": payload.coverage_amount,
        "status": "active",
        "risk_score": quote.risk_score,
        "active_perils": active_perils,
        "renewal_at": (datetime.now(timezone.utc) + timedelta(days=7)).isoformat(),
    }
    saved = await repository.upsert_subscription(payload.user_id, subscription)
    return SubscriptionResponse(**saved)


@router.get("/dashboard/{user_id}", response_model=DashboardResponse)
async def user_dashboard(user_id: str) -> DashboardResponse:
    user = await repository.get_user_by_id(user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    analytics = await repository.get_system_analytics()
    subscription = await repository.get_subscription(user_id)
    weather = await weather_service.get_city_weather(user["city"])
    claims = await repository.list_claims_for_user(user_id)
    notifications = await repository.list_notifications(user_id)
    metrics = [
        {"label": "Protected earnings", "value": "Rs 18.4k", "delta": "+12%", "tone": "success"},
        {"label": "Auto-trigger hit rate", "value": "94%", "delta": "+6%", "tone": "info"},
        {"label": "Payout speed", "value": "8 min", "delta": "-2 min", "tone": "warning"},
    ]
    return DashboardResponse(
        user_name=user["name"],
        risk_score=subscription["risk_score"] if subscription else weather["risk_score"],
        active_coverage=subscription or {"plan_name": "No active plan", "weekly_premium": 0, "coverage_amount": 0, "status": "inactive", "active_perils": [], "renewal_at": datetime.now(timezone.utc).isoformat()},
        weather=weather,
        metrics=metrics,
        earnings_series=analytics["earnings_series"],
        risk_history=analytics["risk_history"],
        claims_preview=claims[:3],
        notifications=notifications,
    )


@router.get("/claims/{user_id}", response_model=list[ClaimResponse])
async def list_claims(user_id: str) -> list[ClaimResponse]:
    claims = await repository.list_claims_for_user(user_id)
    return [ClaimResponse(**claim) for claim in claims]


@router.post("/claims/trigger", response_model=ClaimResponse, status_code=status.HTTP_201_CREATED)
async def trigger_claim(payload: ClaimTriggerRequest) -> ClaimResponse:
    user = await repository.get_user_by_id(payload.user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    fraud_flags = detect_fraud_flags(user, payload.location_lat, payload.location_lng, payload.disruption_index)
    payout_amount = round(user["avg_weekly_income"] * min(0.55, payload.disruption_index / 180), 2)
    claim = {
        "id": f"clm_{uuid4().hex[:8]}",
        "user_id": payload.user_id,
        "title": f"{payload.peril.title()} disruption auto-trigger",
        "peril": payload.peril,
        "status": "processing" if fraud_flags else "approved",
        "payout_amount": payout_amount,
        "city": payload.city,
        "created_at": datetime.now(timezone.utc).isoformat(),
        "trigger_source": "Parametric engine",
        "confidence": round(payload.disruption_index / 100, 2),
        "fraud_flags": fraud_flags,
        "timeline": [
            {"label": "Policy active", "completed": True},
            {"label": "Trigger validated", "completed": True},
            {"label": "Fraud scan", "completed": True},
            {"label": "Payout released", "completed": not fraud_flags},
        ],
    }
    saved = await repository.create_claim(claim)
    return ClaimResponse(**saved)


@router.get("/admin/overview", response_model=AdminDashboardResponse)
async def admin_overview() -> AdminDashboardResponse:
    analytics = await repository.get_system_analytics()
    return AdminDashboardResponse(**analytics["admin_metrics"])

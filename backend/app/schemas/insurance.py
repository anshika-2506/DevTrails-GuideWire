from pydantic import BaseModel, Field


class QuoteRequest(BaseModel):
    city: str
    platform: str
    vehicle_type: str
    weekly_income: float = Field(gt=0)
    coverage_amount: float = Field(gt=0)
    hours_per_day: int = Field(ge=1, le=16)
    risk_tolerance: int = Field(ge=1, le=100)
    include_rain: bool = True
    include_heat: bool = True
    include_pollution: bool = True
    include_curfew: bool = True


class QuoteResponse(BaseModel):
    weekly_premium: float
    risk_score: int
    payout_probability: float
    recommended_plan: str
    weather_risk: dict
    premium_breakdown: list[dict]


class SubscriptionRequest(QuoteRequest):
    user_id: str


class SubscriptionResponse(BaseModel):
    id: str
    plan_name: str
    weekly_premium: float
    coverage_amount: float
    status: str
    risk_score: int
    active_perils: list[str]
    renewal_at: str

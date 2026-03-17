from pydantic import BaseModel


class MetricCard(BaseModel):
    label: str
    value: str
    delta: str
    tone: str


class WeatherSnapshot(BaseModel):
    city: str
    condition: str
    temperature_c: int
    feels_like_c: int
    rainfall_mm: int
    aqi: int
    risk_score: int
    peril: str
    trend: str
    updated_at: str


class DashboardResponse(BaseModel):
    user_name: str
    risk_score: int
    active_coverage: dict
    weather: WeatherSnapshot
    metrics: list[MetricCard]
    earnings_series: list[dict]
    risk_history: list[dict]
    claims_preview: list[dict]
    notifications: list[dict]

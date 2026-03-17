from pydantic import BaseModel


class AdminDashboardResponse(BaseModel):
    active_policies: int
    claims_processed: int
    fraud_alerts: int
    payout_volume: int
    conversion_rate: float
    loss_ratio: float
    portfolio_mix: list[dict]
    city_exposure: list[dict]
    fraud_cases: list[dict]

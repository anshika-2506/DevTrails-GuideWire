from pydantic import BaseModel, Field


class ClaimTriggerRequest(BaseModel):
    user_id: str
    peril: str
    city: str
    location_lat: float = Field(ge=-90, le=90)
    location_lng: float = Field(ge=-180, le=180)
    disruption_index: int = Field(ge=0, le=100)


class ClaimResponse(BaseModel):
    id: str
    title: str
    peril: str
    status: str
    payout_amount: float
    city: str
    created_at: str
    trigger_source: str
    confidence: float
    fraud_flags: list[str]
    timeline: list[dict]

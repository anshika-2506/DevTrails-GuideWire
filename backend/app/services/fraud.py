from math import sqrt


def _distance_km(lat1: float, lng1: float, lat2: float, lng2: float) -> float:
    return sqrt((lat1 - lat2) ** 2 + (lng1 - lng2) ** 2) * 111


def detect_fraud_flags(user: dict, location_lat: float, location_lng: float, disruption_index: int) -> list[str]:
    flags: list[str] = []
    distance = _distance_km(user["home_lat"], user["home_lng"], location_lat, location_lng)
    if distance > 18:
        flags.append("location drift")
    if disruption_index < 40:
        flags.append("weak external trigger")
    if user["avg_weekly_income"] > 12000 and disruption_index > 92:
        flags.append("manual review")
    return flags

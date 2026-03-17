from __future__ import annotations

from datetime import datetime, timezone
from random import Random

from app.core.config import get_settings


CITY_BASELINES = {
    "Bengaluru": {"temperature": 30, "rainfall": 18, "aqi": 118, "condition": "Monsoon Spike", "peril": "rain"},
    "Delhi": {"temperature": 37, "rainfall": 6, "aqi": 174, "condition": "Air Stress", "peril": "pollution"},
    "Mumbai": {"temperature": 32, "rainfall": 22, "aqi": 92, "condition": "Heavy Humidity", "peril": "rain"},
    "Hyderabad": {"temperature": 39, "rainfall": 4, "aqi": 110, "condition": "Heat Pressure", "peril": "heat"},
}


class WeatherService:
    def __init__(self) -> None:
        self._rng = Random(11)

    async def get_city_weather(self, city: str) -> dict:
        settings = get_settings()
        if settings.use_mock_externals or not settings.openweather_api_key:
            baseline = CITY_BASELINES.get(city, CITY_BASELINES["Bengaluru"])
            temperature = baseline["temperature"] + self._rng.randint(-2, 3)
            rainfall = max(0, baseline["rainfall"] + self._rng.randint(-4, 6))
            aqi = max(40, baseline["aqi"] + self._rng.randint(-20, 28))
            risk_score = min(95, int(rainfall * 1.8 + max(temperature - 32, 0) * 3.1 + aqi * 0.22))
            return {
                "city": city,
                "condition": baseline["condition"],
                "temperature_c": temperature,
                "feels_like_c": temperature + self._rng.randint(1, 4),
                "rainfall_mm": rainfall,
                "aqi": aqi,
                "risk_score": risk_score,
                "peril": baseline["peril"],
                "trend": "Rising fast" if risk_score > 70 else "Stable window",
                "updated_at": datetime.now(timezone.utc).isoformat(),
            }

        return CITY_BASELINES.get(city, CITY_BASELINES["Bengaluru"])


weather_service = WeatherService()

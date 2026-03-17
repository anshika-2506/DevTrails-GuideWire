from __future__ import annotations

from dataclasses import dataclass
from random import Random

import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import LogisticRegression


@dataclass
class PricingPrediction:
    risk_score: int
    premium_multiplier: float
    payout_probability: float


class RiskEngine:
    def __init__(self) -> None:
        self._rng = Random(7)
        self._pricing_model = RandomForestRegressor(n_estimators=60, max_depth=6, random_state=7)
        self._claim_model = LogisticRegression(max_iter=500)
        self._train()

    def _train(self) -> None:
        samples = []
        premiums = []
        claim_targets = []
        for _ in range(240):
            rainfall = self._rng.randint(0, 90)
            temp = self._rng.randint(20, 46)
            aqi = self._rng.randint(30, 280)
            hours = self._rng.randint(4, 14)
            coverage = self._rng.randint(1000, 5000)
            income = self._rng.randint(2500, 15000)
            disruption = self._rng.randint(10, 95)
            features = [rainfall, temp, aqi, hours, coverage, income, disruption]
            samples.append(features)
            risk = rainfall * 0.32 + max(temp - 32, 0) * 1.7 + aqi * 0.18 + hours * 1.4 + disruption * 0.4
            premium = max(79, min(349, 55 + risk * 0.9 + coverage / 60 + income / 250))
            premiums.append(premium)
            claim_targets.append(1 if risk > 68 or (aqi > 170 and rainfall > 30) else 0)

        x = np.array(samples)
        self._pricing_model.fit(x, np.array(premiums))
        self._claim_model.fit(x, np.array(claim_targets))

    def predict(
        self,
        rainfall: int,
        temperature: int,
        aqi: int,
        hours_per_day: int,
        coverage_amount: float,
        weekly_income: float,
        disruption_index: int,
    ) -> PricingPrediction:
        features = np.array(
            [[rainfall, temperature, aqi, hours_per_day, coverage_amount, weekly_income, disruption_index]]
        )
        base_premium = float(self._pricing_model.predict(features)[0])
        payout_probability = float(self._claim_model.predict_proba(features)[0][1])
        raw_risk = min(100, max(18, int((rainfall * 0.35) + (aqi * 0.14) + max(temperature - 30, 0) * 1.8)))
        return PricingPrediction(
            risk_score=raw_risk,
            premium_multiplier=round(base_premium / 100, 2),
            payout_probability=round(payout_probability, 2),
        )


risk_engine = RiskEngine()

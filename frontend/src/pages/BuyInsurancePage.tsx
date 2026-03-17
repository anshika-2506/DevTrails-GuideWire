import { useEffect, useState } from "react";
import { pulsecoverApi } from "../api/pulsecover";
import GlassCard from "../components/GlassCard";
import RiskGauge from "../components/RiskGauge";
import { inr, percent } from "../utils/format";

const initialForm = {
  city: "Bengaluru",
  platform: "Swiggy",
  vehicle_type: "bike",
  weekly_income: 7000,
  coverage_amount: 2800,
  hours_per_day: 10,
  risk_tolerance: 65,
  include_rain: true,
  include_heat: true,
  include_pollution: true,
  include_curfew: false
};

type ToggleField = "include_rain" | "include_heat" | "include_pollution" | "include_curfew";

export default function BuyInsurancePage() {
  const [form, setForm] = useState(initialForm);
  const [quote, setQuote] = useState<any>(null);
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    pulsecoverApi.quote(form).then(setQuote);
  }, [form]);

  const toggle = (key: ToggleField) =>
    setForm((current) => ({ ...current, [key]: !current[key] }));

  const handleSubscribe = async () => {
    await pulsecoverApi.subscribe({ ...form, user_id: "usr_001" });
    setSubscribed(true);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8 pb-16 pt-8">
      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <GlassCard className="p-7">
          <p className="text-sm uppercase tracking-[0.25em] text-cyanGlow">Weekly subscription designer</p>
          <h1 className="mt-3 font-display text-4xl font-bold">Build a smart cover plan that adapts to every shift.</h1>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="space-y-5">
              <label className="block">
                <span className="mb-2 block text-sm text-haze/75">Weekly income target</span>
                <input type="range" min="3000" max="15000" step="500" value={form.weekly_income} onChange={(e) => setForm({ ...form, weekly_income: Number(e.target.value) })} className="w-full" />
                <div className="mt-2 text-lg font-semibold text-white">{inr(form.weekly_income)}</div>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-haze/75">Coverage amount</span>
                <input type="range" min="1000" max="5000" step="100" value={form.coverage_amount} onChange={(e) => setForm({ ...form, coverage_amount: Number(e.target.value) })} className="w-full" />
                <div className="mt-2 text-lg font-semibold text-white">{inr(form.coverage_amount)}</div>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-haze/75">Hours on road per day</span>
                <input type="range" min="4" max="16" value={form.hours_per_day} onChange={(e) => setForm({ ...form, hours_per_day: Number(e.target.value) })} className="w-full" />
                <div className="mt-2 text-lg font-semibold text-white">{form.hours_per_day} hrs</div>
              </label>
            </div>
            <div className="space-y-5">
              <label className="block">
                <span className="mb-2 block text-sm text-haze/75">Risk tolerance</span>
                <input type="range" min="1" max="100" value={form.risk_tolerance} onChange={(e) => setForm({ ...form, risk_tolerance: Number(e.target.value) })} className="w-full" />
                <div className="mt-2 text-lg font-semibold text-white">{form.risk_tolerance}/100</div>
              </label>
              <div>
                <span className="mb-3 block text-sm text-haze/75">Perils included</span>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    ["include_rain", "Rain"],
                    ["include_heat", "Heat"],
                    ["include_pollution", "Pollution"],
                    ["include_curfew", "Curfew"]
                  ].map(([key, label]) => (
                    <button
                      key={key}
                      onClick={() => toggle(key as ToggleField)}
                      className={`rounded-2xl border px-4 py-3 text-left transition ${form[key as keyof typeof initialForm] ? "border-cyanGlow/40 bg-cyanGlow/10 text-white" : "border-white/10 bg-white/5 text-haze/70"}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="rounded-[28px] bg-gradient-to-br from-cyanGlow/15 via-white/5 to-sunrise/15 p-5">
                <p className="text-sm text-haze/75">AI recommendation</p>
                <p className="mt-2 font-display text-2xl font-bold text-white">{quote?.recommended_plan ?? "Loading..."}</p>
                <p className="mt-2 text-sm leading-7 text-haze/70">Calibrated using city weather pressure, hours on road, and coverage demand.</p>
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          {quote ? (
            <>
              <RiskGauge score={quote.risk_score} label="AI risk score" />
              <div className="mt-6 space-y-3">
                <div className="flex justify-between rounded-2xl bg-white/5 p-4"><span className="text-haze/75">Weekly premium</span><span className="font-semibold text-white">{inr(quote.weekly_premium)}</span></div>
                <div className="flex justify-between rounded-2xl bg-white/5 p-4"><span className="text-haze/75">Claim probability</span><span className="font-semibold text-white">{percent(quote.payout_probability)}</span></div>
                <div className="flex justify-between rounded-2xl bg-white/5 p-4"><span className="text-haze/75">Weather trigger</span><span className="font-semibold text-white">{quote.weather_risk.condition}</span></div>
              </div>
              <div className="mt-6 space-y-2">
                {quote.premium_breakdown.map((item: any) => (
                  <div key={item.label} className="flex justify-between text-sm text-haze/80">
                    <span>{item.label}</span>
                    <span>{inr(item.value)}</span>
                  </div>
                ))}
              </div>
              <button onClick={handleSubscribe} className="mt-6 w-full rounded-full bg-gradient-to-r from-cyanGlow to-goldRush px-5 py-3 font-semibold text-slateNight transition hover:scale-[1.01]">
                Activate weekly protection
              </button>
              {subscribed && <p className="mt-4 rounded-2xl bg-emerald-400/15 px-4 py-3 text-sm text-emerald-200">Subscription activated. Your dashboard will reflect the updated cover state.</p>}
            </>
          ) : (
            <div className="h-80 animate-pulse rounded-[28px] bg-white/5" />
          )}
        </GlassCard>
      </div>
    </div>
  );
}

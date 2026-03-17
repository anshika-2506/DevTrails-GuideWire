import { useEffect, useState } from "react";
import { pulsecoverApi } from "../api/pulsecover";
import { ExposureChart, PortfolioChart } from "../components/Charts";
import GlassCard from "../components/GlassCard";

export default function AdminPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    pulsecoverApi.adminOverview().then(setData);
  }, []);

  if (!data) {
    return <div className="mx-auto mt-24 h-40 max-w-7xl animate-pulse rounded-[32px] border border-white/10 bg-white/5" />;
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 pb-16 pt-8">
      <div>
        <p className="text-sm uppercase tracking-[0.25em] text-cyanGlow">Admin analytics</p>
        <h1 className="mt-2 font-display text-4xl font-bold">Portfolio health, fraud pressure, and exposure trends in one cockpit.</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-6">
        {[
          ["Active policies", data.active_policies],
          ["Claims processed", data.claims_processed],
          ["Fraud alerts", data.fraud_alerts],
          ["Payout volume", `Rs ${(data.payout_volume / 100000).toFixed(1)}L`],
          ["Conversion", `${data.conversion_rate}%`],
          ["Loss ratio", `${data.loss_ratio}%`]
        ].map(([label, value]) => (
          <GlassCard key={label as string} className="p-5">
            <p className="text-sm text-haze/70">{label}</p>
            <p className="mt-3 font-display text-3xl font-bold text-white">{value}</p>
          </GlassCard>
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <GlassCard className="p-6">
          <h2 className="font-display text-2xl font-semibold">Coverage mix by peril</h2>
          <PortfolioChart data={data.portfolio_mix} />
        </GlassCard>
        <GlassCard className="p-6">
          <h2 className="font-display text-2xl font-semibold">City exposure vs risk</h2>
          <ExposureChart data={data.city_exposure} />
        </GlassCard>
      </div>
      <GlassCard className="p-6">
        <h2 className="font-display text-2xl font-semibold">Fraud watchlist</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {data.fraud_cases.map((item: any) => (
            <div key={item.id} className="rounded-[24px] border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-haze/60">{item.id}</p>
              <h3 className="mt-2 font-semibold text-white">{item.worker}</h3>
              <p className="mt-2 text-sm text-haze/70">{item.reason}</p>
              <div
                className={`mt-4 inline-flex rounded-full px-3 py-1 text-sm ${
                  item.severity === "high" ? "bg-rose-400/15 text-rose-200" : "bg-goldRush/15 text-goldRush"
                }`}
              >
                {item.severity}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

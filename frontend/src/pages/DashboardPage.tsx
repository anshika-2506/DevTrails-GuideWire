import { useEffect, useState } from "react";
import { CloudLightning, ShieldCheck, WalletCards } from "lucide-react";
import { pulsecoverApi } from "../api/pulsecover";
import { EarningsChart } from "../components/Charts";
import GlassCard from "../components/GlassCard";
import NotificationStack from "../components/NotificationStack";
import RiskGauge from "../components/RiskGauge";

type DashboardData = {
  user_name: string;
  risk_score: number;
  active_coverage: Record<string, any>;
  weather: Record<string, any>;
  metrics: Array<{ label: string; value: string; delta: string }>;
  earnings_series: Array<Record<string, any>>;
  claims_preview: Array<Record<string, any>>;
  notifications: Array<Record<string, any>>;
};

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    pulsecoverApi.dashboard().then(setData);
  }, []);

  if (!data) {
    return <div className="mx-auto mt-24 h-40 max-w-7xl animate-pulse rounded-[32px] border border-white/10 bg-white/5" />;
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 pb-16 pt-8">
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <GlassCard className="p-7">
          <p className="text-sm text-cyanGlow">Worker command center</p>
          <h1 className="mt-3 font-display text-4xl font-bold">{data.user_name}, your earnings shield is live.</h1>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {data.metrics.map((metric) => (
              <GlassCard key={metric.label} className="p-5">
                <p className="text-sm text-haze/70">{metric.label}</p>
                <p className="mt-4 font-display text-3xl font-bold text-white">{metric.value}</p>
                <p className="mt-2 text-sm text-emerald-200">{metric.delta}</p>
              </GlassCard>
            ))}
          </div>
          <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <GlassCard className="p-5">
              <div className="mb-4 flex items-center gap-3">
                <WalletCards className="text-goldRush" />
                <h2 className="font-display text-xl font-semibold">Protected vs earned</h2>
              </div>
              <EarningsChart data={data.earnings_series} />
            </GlassCard>
            <GlassCard className="p-5">
              <div className="mb-4 flex items-center gap-3">
                <CloudLightning className="text-sunrise" />
                <h2 className="font-display text-xl font-semibold">Live disruption pulse</h2>
              </div>
              <RiskGauge score={data.risk_score} label={data.weather.condition} />
              <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-haze/70">
                <div className="rounded-2xl bg-white/5 p-4">Rainfall: {data.weather.rainfall_mm} mm</div>
                <div className="rounded-2xl bg-white/5 p-4">AQI: {data.weather.aqi}</div>
                <div className="rounded-2xl bg-white/5 p-4">Feels like: {data.weather.feels_like_c} C</div>
                <div className="rounded-2xl bg-white/5 p-4">Trend: {data.weather.trend}</div>
              </div>
            </GlassCard>
          </div>
        </GlassCard>

        <div className="space-y-6">
          <GlassCard className="p-6">
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-cyanGlow" />
              <div>
                <p className="text-sm text-haze/70">Active plan</p>
                <p className="font-display text-2xl font-bold text-white">{data.active_coverage.plan_name}</p>
              </div>
            </div>
            <div className="mt-6 space-y-3 text-sm text-haze/80">
              <div className="flex justify-between rounded-2xl bg-white/5 p-4"><span>Weekly premium</span><span>Rs {data.active_coverage.weekly_premium}</span></div>
              <div className="flex justify-between rounded-2xl bg-white/5 p-4"><span>Coverage</span><span>Rs {data.active_coverage.coverage_amount}</span></div>
              <div className="flex justify-between rounded-2xl bg-white/5 p-4"><span>Renewal</span><span>{new Date(data.active_coverage.renewal_at).toLocaleDateString()}</span></div>
            </div>
          </GlassCard>
          <NotificationStack notifications={data.notifications} />
        </div>
      </div>
    </div>
  );
}

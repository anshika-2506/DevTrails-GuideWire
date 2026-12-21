
import { useEffect, useState } from "react";
import {
  CloudLightning,
  ShieldCheck,
  WalletCards,
  TrendingUp,
  CloudRain,
  Wind,
  Thermometer,
  Activity,
  ArrowUpRight,
} from "lucide-react";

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
    return (
      <div className="mx-auto max-w-7xl space-y-6 px-4 pt-10">
        <div className="h-48 animate-pulse rounded-[28px] border border-white/10 bg-white/5" />
        <div className="grid gap-5 md:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-32 animate-pulse rounded-[24px] border border-white/10 bg-white/5"
            />
          ))}
        </div>
        <div className="h-80 animate-pulse rounded-[28px] border border-white/10 bg-white/5" />
      </div>
    );
  }

  const weatherStats = [
    {
      label: "Rainfall",
      value: `${data.weather.rainfall_mm} mm`,
      icon: CloudRain,
      color: "text-blue-300",
    },
    {
      label: "Air Quality",
      value: data.weather.aqi,
      icon: Wind,
      color: "text-emerald-300",
    },
    {
      label: "Feels Like",
      value: `${data.weather.feels_like_c}°C`,
      icon: Thermometer,
      color: "text-orange-300",
    },
    {
      label: "Trend",
      value: data.weather.trend,
      icon: Activity,
      color: "text-purple-300",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-7 px-4 pb-16 pt-8 sm:px-6 lg:px-8">

      {/* Welcome Section */}
      <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-[#142d3d] via-[#102633] to-[#101b2b] p-7 shadow-2xl sm:p-10">

        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs font-semibold tracking-wide text-cyan-200">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            WORKER COMMAND CENTER
          </div>

          <h1 className="mt-5 max-w-3xl font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Welcome back, {data.user_name}.
            <span className="mt-2 block bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
              Your earnings shield is live.
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-haze/70 sm:text-base">
            Stay protected against unexpected disruptions. Track your earnings,
            monitor environmental risks, and keep your coverage active.
          </p>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid gap-6 lg:grid-cols-[1fr_350px]">

        {/* Main Dashboard */}
        <div className="min-w-0 space-y-6">

          {/* Metrics */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {data.metrics.map((metric, index) => (
              <GlassCard
                key={metric.label}
                className="group relative overflow-hidden p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/30"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-medium text-haze/65">
                    {metric.label}
                  </p>

                  <div className="rounded-xl bg-cyan-300/10 p-2 text-cyan-300 transition-colors group-hover:bg-cyan-300/20">
                    {index === 0 ? (
                      <WalletCards size={19} />
                    ) : index === 1 ? (
                      <ShieldCheck size={19} />
                    ) : (
                      <TrendingUp size={19} />
                    )}
                  </div>
                </div>

                <p className="mt-5 font-display text-3xl font-bold text-white">
                  {metric.value}
                </p>

                <div className="mt-3 flex items-center gap-2 text-sm text-emerald-300">
                  <ArrowUpRight size={16} />
                  {metric.delta}
                </div>

                <div className="absolute -bottom-10 -right-10 h-24 w-24 rounded-full bg-cyan-300/5 blur-2xl transition-all group-hover:bg-cyan-300/10" />
              </GlassCard>
            ))}
          </div>

          {/* Earnings Chart */}
          <GlassCard className="overflow-hidden p-6 sm:p-7">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-amber-300/10 p-3 text-goldRush">
                  <WalletCards size={21} />
                </div>

                <div>
                  <h2 className="font-display text-xl font-semibold text-white">
                    Protected vs Earned
                  </h2>
                  <p className="mt-1 text-xs text-haze/50">
                    Your earnings protection overview
                  </p>
                </div>
              </div>

              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-haze/60">
                Earnings Overview
              </span>
            </div>

            <EarningsChart data={data.earnings_series} />
          </GlassCard>

          {/* Weather and Risk */}
          <GlassCard className="overflow-hidden p-6 sm:p-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-orange-400/10 p-3 text-sunrise">
                <CloudLightning size={21} />
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-white">
                  Live Disruption Pulse
                </h2>
                <p className="mt-1 text-xs text-haze/50">
                  Environmental conditions and risk monitoring
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <RiskGauge
                score={data.risk_score}
                label={data.weather.condition}
              />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {weatherStats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.label}
                    className="group rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.06]"
                  >
                    <div className="flex items-center gap-2">
                      <Icon size={17} className={stat.color} />
                      <span className="text-xs text-haze/55">
                        {stat.label}
                      </span>
                    </div>

                    <p className="mt-3 text-lg font-semibold text-white">
                      {stat.value ?? "—"}
                    </p>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">

          {/* Active Coverage */}
          <GlassCard className="relative overflow-hidden p-6 transition-all duration-300 hover:border-cyan-300/20">

            <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl" />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-cyan-300/10 p-3 text-cyanGlow">
                    <ShieldCheck size={22} />
                  </div>

                  <div>
                    <p className="text-xs text-haze/55">YOUR PROTECTION</p>
                    <h2 className="mt-1 font-display text-lg font-semibold text-white">
                      Active Plan
                    </h2>
                  </div>
                </div>

                <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-[10px] font-semibold text-emerald-300">
                  ACTIVE
                </span>
              </div>

              <div className="mt-7">
                <p className="text-xs text-haze/50">Current coverage</p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  {data.active_coverage.plan_name}
                </h3>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/5 bg-white/[0.04] p-4">
                  <span className="text-sm text-haze/65">
                    Weekly premium
                  </span>
                  <span className="font-semibold text-white">
                    Rs {data.active_coverage.weekly_premium}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/5 bg-white/[0.04] p-4">
                  <span className="text-sm text-haze/65">
                    Coverage
                  </span>
                  <span className="font-semibold text-cyan-200">
                    Rs {data.active_coverage.coverage_amount}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/5 bg-white/[0.04] p-4">
                  <span className="text-sm text-haze/65">
                    Renewal
                  </span>
                  <span className="text-sm font-semibold text-white">
                    {new Date(
                      data.active_coverage.renewal_at
                    ).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Notifications */}
          <NotificationStack notifications={data.notifications} />

        </div>
      </div>
    </div>
  );
}

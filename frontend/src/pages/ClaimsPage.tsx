import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { pulsecoverApi } from "../api/pulsecover";
import GlassCard from "../components/GlassCard";
import { inr } from "../utils/format";

export default function ClaimsPage() {
  const [claims, setClaims] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const loadClaims = () => pulsecoverApi.claims().then(setClaims);

  useEffect(() => {
    loadClaims();
  }, []);

  const triggerClaim = async () => {
    setLoading(true);
    await pulsecoverApi.triggerClaim({
      user_id: "usr_001",
      peril: "rain",
      city: "Bengaluru",
      location_lat: 12.9731,
      location_lng: 77.599,
      disruption_index: 84
    });
    await loadClaims();
    setLoading(false);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8 pb-16 pt-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-cyanGlow">Auto-trigger claims</p>
          <h1 className="mt-2 font-display text-4xl font-bold">Track disruption events and payout status in real time.</h1>
        </div>
        <button onClick={triggerClaim} className="rounded-full bg-gradient-to-r from-sunrise to-goldRush px-5 py-3 font-semibold text-slateNight">
          Simulate instant payout
        </button>
      </div>

      {loading && (
        <GlassCard className="overflow-hidden p-6">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="h-2 rounded-full bg-gradient-to-r from-cyanGlow via-white to-sunrise"
          />
          <p className="mt-4 text-sm text-haze/70">Claim engine is validating trigger feed, GPS consistency, and payout instructions.</p>
        </GlassCard>
      )}

      <div className="grid gap-5">
        {claims.map((claim) => (
          <GlassCard key={claim.id} className="p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <h3 className="font-display text-2xl font-semibold text-white">{claim.title}</h3>
                <p className="mt-2 text-sm text-haze/70">
                  {claim.city} • {claim.trigger_source} • Confidence {Math.round(claim.confidence * 100)}%
                </p>
              </div>
              <div
                className={`rounded-full px-4 py-2 text-sm ${
                  claim.status === "approved"
                    ? "bg-emerald-400/15 text-emerald-200"
                    : claim.status === "processing"
                      ? "bg-goldRush/15 text-goldRush"
                      : "bg-cyanGlow/15 text-cyanGlow"
                }`}
              >
                {claim.status}
              </div>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-[220px_1fr]">
              <div className="rounded-[24px] bg-white/5 p-5">
                <p className="text-sm text-haze/70">Payout amount</p>
                <p className="mt-2 font-display text-4xl font-bold text-white">{inr(claim.payout_amount)}</p>
              </div>
              <div className="grid gap-3 md:grid-cols-4">
                {claim.timeline.map((step: any) => (
                  <div
                    key={step.label}
                    className={`rounded-2xl border p-4 text-sm ${
                      step.completed
                        ? "border-cyanGlow/30 bg-cyanGlow/10 text-white"
                        : "border-white/10 bg-white/5 text-haze/70"
                    }`}
                  >
                    {step.label}
                  </div>
                ))}
              </div>
            </div>
            {!!claim.fraud_flags.length && (
              <div className="mt-4 rounded-2xl bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
                Fraud review flags: {claim.fraud_flags.join(", ")}
              </div>
            )}
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

import { ArrowUpRight } from "lucide-react";
import GlassCard from "./GlassCard";

type Props = {
  label: string;
  value: string;
  delta: string;
};

export default function MetricTile({ label, value, delta }: Props) {
  return (
    <GlassCard className="p-5">
      <p className="text-sm text-haze/70">{label}</p>
      <div className="mt-4 flex items-end justify-between">
        <div className="font-display text-3xl font-bold text-white">{value}</div>
        <div className="flex items-center gap-1 rounded-full bg-emerald-400/15 px-3 py-1 text-sm text-emerald-200">
          <ArrowUpRight size={16} />
          {delta}
        </div>
      </div>
    </GlassCard>
  );
}

type Props = {
  score: number;
  label?: string;
};

export default function RiskGauge({ score, label = "Live Risk Meter" }: Props) {
  const rotation = -90 + (score / 100) * 180;
  const tone =
    score > 75
      ? "from-sunrise to-rose-400"
      : score > 50
        ? "from-goldRush to-orange-400"
        : "from-cyanGlow to-emerald-300";

  return (
    <div className="relative mx-auto flex w-full max-w-[280px] flex-col items-center">
      <div className="relative h-40 w-72 overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 mx-auto h-72 w-72 rounded-full border-[18px] border-white/10" />
        <div
          className={`absolute inset-x-0 bottom-0 mx-auto h-72 w-72 rounded-full border-[18px] border-transparent border-t-transparent bg-gradient-to-r ${tone} [mask-image:linear-gradient(to_bottom,transparent_45%,black_46%)]`}
        />
        <div
          className="absolute bottom-0 left-1/2 h-24 w-1 origin-bottom rounded-full bg-white shadow-neon transition-transform duration-700"
          style={{ transform: `translateX(-50%) rotate(${rotation}deg)` }}
        />
        <div className="absolute bottom-0 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-white" />
      </div>
      <p className="text-sm uppercase tracking-[0.25em] text-haze/60">{label}</p>
      <p className="font-display text-5xl font-bold text-white">{score}</p>
    </div>
  );
}

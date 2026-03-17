import { motion } from "framer-motion";
import { ArrowRight, CloudRain, Shield, Wallet, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import GlassCard from "../components/GlassCard";
import MetricTile from "../components/MetricTile";
import RiskGauge from "../components/RiskGauge";
import SectionHeading from "../components/SectionHeading";

const features = [
  { icon: CloudRain, title: "Auto weather triggers", body: "Rain, heat, AQI, and civic alerts continuously price and activate protection." },
  { icon: Wallet, title: "Instant payout simulation", body: "Parametric claims settle in minutes with transparent trigger timelines." },
  { icon: Shield, title: "Fraud-aware engine", body: "Basic anomaly detection validates location drift, weak triggers, and suspicious patterns." },
  { icon: Zap, title: "AI dynamic pricing", body: "ML models adapt premiums weekly based on route, climate volatility, and earnings profile." }
];

export default function LandingPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-24 px-2 pb-20 pt-8 md:px-4">
      <section className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="inline-flex rounded-full border border-cyanGlow/30 bg-cyanGlow/10 px-4 py-2 text-sm text-cyanGlow">
            AI-powered parametric income protection for India&apos;s gig economy
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="mt-6 font-display text-5xl font-extrabold leading-tight text-white md:text-7xl">
            Delivery income insurance built for
            <span className="bg-gradient-to-r from-cyanGlow via-white to-goldRush bg-clip-text text-transparent"> monsoons, heatwaves, and city shocks.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }} className="mt-6 max-w-2xl text-lg leading-8 text-haze/80">
            PulseCover protects Zomato, Swiggy, Amazon, and hyperlocal workers from income loss using external data, automatic claim triggers, and startup-grade user experience.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }} className="mt-8 flex flex-wrap gap-4">
            <Link to="/register" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-slateNight transition hover:scale-[1.02]">
              Launch Demo <ArrowRight size={18} />
            </Link>
            <Link to="/dashboard" className="inline-flex items-center rounded-full border border-white/15 px-6 py-3 text-white hover:bg-white/10">
              Explore dashboard
            </Link>
          </motion.div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <MetricTile label="Workers protected" value="2.8k+" delta="+18%" />
            <MetricTile label="Avg payout time" value="8 min" delta="-22%" />
            <MetricTile label="Trigger accuracy" value="94%" delta="+6%" />
          </div>
        </div>
        <GlassCard className="relative overflow-hidden p-6">
          <div className="absolute inset-x-6 top-6 h-40 rounded-[28px] bg-gradient-to-br from-cyanGlow/30 to-transparent blur-2xl" />
          <div className="relative">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm text-haze/70">Live disruption engine</p>
                <h3 className="font-display text-2xl font-bold">Bengaluru South Zone</h3>
              </div>
              <div className="rounded-full bg-rose-400/15 px-4 py-2 text-sm text-rose-200">High event risk</div>
            </div>
            <RiskGauge score={78} />
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <GlassCard className="p-4">
                <p className="text-sm text-haze/70">Rainfall</p>
                <p className="mt-2 text-3xl font-bold text-white">18 mm</p>
              </GlassCard>
              <GlassCard className="p-4">
                <p className="text-sm text-haze/70">Projected payout</p>
                <p className="mt-2 text-3xl font-bold text-white">Rs 540</p>
              </GlassCard>
            </div>
          </div>
        </GlassCard>
      </section>

      <section className="space-y-10">
        <SectionHeading
          eyebrow="Platform Highlights"
          title="Built like a modern insurtech product, not a tired policy portal."
          description="Glass layers, vibrant gradients, motion-rich charts, and instant clarity for workers and operations teams."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div key={feature.title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
              <GlassCard className="h-full p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/12">
                <feature.icon className="text-cyanGlow" size={28} />
                <h3 className="mt-5 font-display text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-haze/75">{feature.body}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

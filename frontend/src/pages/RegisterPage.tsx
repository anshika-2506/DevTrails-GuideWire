import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { pulsecoverApi } from "../api/pulsecover";
import GlassCard from "../components/GlassCard";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "Rider Demo",
    email: "newworker@pulsecover.ai",
    password: "demo1234",
    city: "Bengaluru",
    platform: "Zomato",
    vehicle_type: "bike",
    avg_weekly_income: 6500
  });
  const [error, setError] = useState("");

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    try {
      await pulsecoverApi.register(form);
      navigate("/buy");
    } catch {
      setError("Registration failed. Try a different email.");
    }
  };

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-7xl items-center justify-center px-4 py-12">
      <GlassCard className="w-full max-w-2xl p-8">
        <p className="text-sm uppercase tracking-[0.25em] text-cyanGlow">Create account</p>
        <h1 className="mt-3 font-display text-4xl font-bold">Set up AI income protection in under a minute</h1>
        <form onSubmit={submit} className="mt-8 grid gap-4 md:grid-cols-2">
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-cyanGlow/40" placeholder="Full name" />
          <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-cyanGlow/40" placeholder="Email" />
          <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-cyanGlow/40" placeholder="Password" />
          <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-cyanGlow/40" placeholder="City" />
          <input value={form.platform} onChange={(e) => setForm({ ...form, platform: e.target.value })} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-cyanGlow/40" placeholder="Platform" />
          <input value={form.vehicle_type} onChange={(e) => setForm({ ...form, vehicle_type: e.target.value })} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-cyanGlow/40" placeholder="Vehicle type" />
          <input type="number" value={form.avg_weekly_income} onChange={(e) => setForm({ ...form, avg_weekly_income: Number(e.target.value) })} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-cyanGlow/40 md:col-span-2" placeholder="Average weekly income" />
          {error && <p className="text-sm text-rose-200 md:col-span-2">{error}</p>}
          <button className="rounded-full bg-gradient-to-r from-cyanGlow to-goldRush px-5 py-3 font-semibold text-slateNight md:col-span-2">Create account</button>
        </form>
        <p className="mt-6 text-sm text-haze/70">
          Already have an account?{" "}
          <Link to="/login" className="text-cyanGlow">
            Sign in
          </Link>
        </p>
      </GlassCard>
    </div>
  );
}

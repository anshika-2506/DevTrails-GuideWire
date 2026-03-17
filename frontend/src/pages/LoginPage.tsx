import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { pulsecoverApi } from "../api/pulsecover";
import GlassCard from "../components/GlassCard";

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "rohit@pulsecover.ai", password: "demo1234" });
  const [error, setError] = useState("");

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    try {
      await pulsecoverApi.login(form);
      navigate("/dashboard");
    } catch {
      setError("Login failed. Try the seeded demo credentials.");
    }
  };

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-7xl items-center justify-center px-4 py-12">
      <GlassCard className="w-full max-w-lg p-8">
        <p className="text-sm uppercase tracking-[0.25em] text-cyanGlow">Welcome back</p>
        <h1 className="mt-3 font-display text-4xl font-bold">Sign in to your protection workspace</h1>
        <form onSubmit={submit} className="mt-8 space-y-4">
          <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-cyanGlow/40" placeholder="Email" />
          <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-cyanGlow/40" placeholder="Password" />
          {error && <p className="text-sm text-rose-200">{error}</p>}
          <button className="w-full rounded-full bg-gradient-to-r from-cyanGlow to-goldRush px-5 py-3 font-semibold text-slateNight">Sign in</button>
        </form>
        <p className="mt-6 text-sm text-haze/70">
          New here?{" "}
          <Link to="/register" className="text-cyanGlow">
            Create account
          </Link>
        </p>
      </GlassCard>
    </div>
  );
}

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import GlassCard from "./GlassCard";

const links = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/buy", label: "Buy Cover" },
  { to: "/claims", label: "Claims" },
  { to: "/admin", label: "Admin" }
];

export default function NavBar() {
  return (
    <motion.div initial={{ y: -18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="sticky top-4 z-50">
      <GlassCard className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyanGlow to-sunrise text-slateNight">
            <ShieldCheck size={22} />
          </div>
          <div>
            <div className="font-display text-lg font-bold text-white">PulseCover</div>
            <div className="text-xs text-haze/70">Parametric protection for gig workers</div>
          </div>
        </Link>
        <div className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm transition ${
                  isActive ? "bg-white/15 text-white" : "text-haze/80 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="text-sm text-haze/80 hover:text-white">
            Sign in
          </Link>
          <Link
            to="/register"
            className="rounded-full bg-gradient-to-r from-cyanGlow via-haze to-goldRush px-4 py-2 text-sm font-semibold text-slateNight"
          >
            Get Started
          </Link>
        </div>
      </GlassCard>
    </motion.div>
  );
}

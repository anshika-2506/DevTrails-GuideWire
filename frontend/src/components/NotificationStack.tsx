import { BellRing } from "lucide-react";
import GlassCard from "./GlassCard";

type Notification = {
  id: string;
  title: string;
  body: string;
  level: string;
};

export default function NotificationStack({ notifications }: { notifications: Notification[] }) {
  return (
    <div className="space-y-4">
      {notifications.map((notification) => (
        <GlassCard key={notification.id} className="flex items-start gap-4 p-4">
          <div className="mt-1 rounded-2xl bg-white/10 p-3 text-cyanGlow">
            <BellRing size={18} />
          </div>
          <div>
            <h4 className="font-semibold text-white">{notification.title}</h4>
            <p className="mt-1 text-sm leading-6 text-haze/70">{notification.body}</p>
          </div>
        </GlassCard>
      ))}
    </div>
  );
}

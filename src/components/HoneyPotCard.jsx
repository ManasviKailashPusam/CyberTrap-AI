import { Activity, Cpu, MapPin, Network } from "lucide-react";

const STATUS = {
  active: { label: "Active", cls: "border-emerald-200 bg-emerald-50 text-emerald-700" },
  offline: { label: "Offline", cls: "border-slate-200 bg-slate-50 text-slate-600" },
  error: { label: "Error", cls: "border-red-200 bg-red-50 text-red-700" },
  deploying: { label: "Deploying", cls: "border-amber-200 bg-amber-50 text-amber-700" },
};

const healthColor = (health) => {
  if (health >= 70) return "bg-emerald-500";
  if (health >= 40) return "bg-amber-500";
  return "bg-red-500";
};

export default function HoneypotCard({ honeypot }) {
  const status = STATUS[honeypot.status] || STATUS.offline;
  const health = Math.max(0, Math.min(100, honeypot.health || 0));

  return (
    <article className="flex flex-col rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-[0_10px_30px_-18px_rgba(15,23,42,0.35)]">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-heading text-[15px] font-semibold tracking-tight">{honeypot.name}</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">{honeypot.kind}</p>
        </div>
        <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] ${status.cls}`}>
          {status.label}
        </span>
      </div>

      <p className="mt-3 font-mono text-[13px] text-foreground/80">{honeypot.address}</p>

      <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-[11px]">
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Network className="h-3.5 w-3.5" />
          <span className="text-foreground/80">{honeypot.protocol || "—"}</span>
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Cpu className="h-3.5 w-3.5" />
          <span className="text-foreground/80">{honeypot.engine || "—"}</span>
        </div>
        <div className="col-span-2 flex items-center gap-1.5 text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" />
          <span className="truncate text-foreground/80">{honeypot.location || "—"}</span>
        </div>
      </dl>

      <div className="mt-4">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-muted-foreground">Health</span>
          <span className="font-medium text-foreground">{health}%</span>
        </div>
        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <div className={`h-full rounded-full ${healthColor(health)}`} style={{ width: `${health}%` }} />
        </div>
      </div>

      <div className="mt-4 flex items-center gap-1.5 border-t border-border pt-3 text-[11px] text-muted-foreground">
        <Activity className="h-3.5 w-3.5 text-primary" />
        <span className="font-medium text-foreground">{honeypot.attacks || 0}</span>
        attacks captured
      </div>
    </article>
  );
}
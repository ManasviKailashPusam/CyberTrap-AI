import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Bell, Search, ShieldAlert } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { NAV } from "@/lib/nav";

const ALERTS = [
  { title: "Credential stuffing burst on IND-PLC-01", meta: "Critical · 12m ago" },
  { title: "Malware download attempt blocked on MED-ICU-10", meta: "Critical · 41m ago" },
  { title: "MQTT broker probing detected", meta: "High · 2h ago" },
];

export default function Topbar() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  const submit = (event) => {
    event.preventDefault();
    navigate({ to: "/", search: { q: q.trim() || undefined } });
  };

  return (
    <>
      <div className="sticky top-0 z-30 border-b border-sidebar-border bg-sidebar lg:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <ShieldAlert className="h-[18px] w-[18px]" />
            </span>
            <div className="leading-tight">
              <p className="font-heading text-[15px] font-semibold tracking-tight">CyberTrap AI</p>
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                SOC Platform
              </p>
            </div>
          </div>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm font-semibold text-accent-foreground">
            M
          </span>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-2">
          {NAV.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact: to === "/" }}
              className="flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[12px] font-medium text-muted-foreground"
              activeProps={{ className: "bg-accent text-accent-foreground" }}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="sticky top-0 z-20 flex flex-col gap-3 border-b border-border bg-background/90 px-4 py-3 backdrop-blur lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          System Status: <span className="font-medium text-foreground">Operational</span>
        </div>

        <div className="flex items-center gap-2">
          <form onSubmit={submit} className="relative w-full lg:w-[320px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(event) => setQ(event.target.value)}
              placeholder="Search attacks, IPs, devices..."
              className="h-9 w-full rounded-lg border border-border bg-card pl-9 pr-3 text-[13px] text-foreground placeholder:text-muted-foreground/80 focus:outline-none focus:ring-2 focus:ring-ring/30"
            />
          </form>

          <Popover>
            <PopoverTrigger asChild>
              <button
                type="button"
                aria-label="Notifications"
                className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:text-accent-foreground"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-red-500" />
              </button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-[320px] p-0">
              <div className="border-b border-border px-4 py-3">
                <p className="font-heading text-sm font-semibold">Notifications</p>
                <p className="text-[11px] text-muted-foreground">Alerts needing attention</p>
              </div>
              <ul className="divide-y divide-border">
                {ALERTS.map((alert) => (
                  <li key={alert.title} className="px-4 py-3">
                    <p className="text-[13px] leading-snug text-foreground">{alert.title}</p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">{alert.meta}</p>
                  </li>
                ))}
              </ul>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </>
  );
}
import { Link } from "@tanstack/react-router";
import { ShieldAlert } from "lucide-react";
import { NAV } from "@/lib/nav";

export default function Sidebar({ user }) {
  const initial = (user?.full_name || "SOC").trim().charAt(0).toUpperCase();
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[248px] flex-col border-r border-sidebar-border bg-sidebar lg:flex">
      <div className="flex items-center gap-2.5 px-5 py-5">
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

      <nav className="mt-2 flex-1 space-y-1 px-3">
        {NAV.map(({ to, label, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            activeOptions={{ exact: to === "/" }}
            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-accent/70 hover:text-foreground"
            activeProps={{ className: "bg-accent text-accent-foreground hover:bg-accent" }}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        ))}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <div className="flex items-center gap-2.5 rounded-lg px-2 py-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm font-semibold text-accent-foreground">
            {initial}
          </span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[13px] font-medium">{user?.full_name || "SOC Analyst"}</p>
            <p className="text-[11px] text-muted-foreground">Security Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

import { NavLink } from "react-router-dom";
import { BarChart3, History, Plus } from "lucide-react";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";

const links = [
  { to: "/setup", label: "New interview", icon: Plus },
  { to: "/history", label: "History", icon: History },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
];

export function AppNavbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-base/80 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-6">
        <Logo to="/setup" />
        <nav className="flex items-center gap-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-1.5 rounded px-3 py-1.5 text-sm transition-colors",
                  isActive
                    ? "text-ink-primary bg-base-surface-2"
                    : "text-ink-secondary hover:text-ink-primary"
                )
              }
            >
              <Icon size={14} />
              <span className="hidden sm:inline">{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

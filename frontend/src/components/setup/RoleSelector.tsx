import { BarChart3, Code2, Layers, MonitorSmartphone, Server } from "lucide-react";
import type { Role } from "@/types/interview.types";
import { cn } from "@/lib/utils";

const roles: { value: Role; icon: typeof Code2 }[] = [
  { value: "Software Engineer", icon: Code2 },
  { value: "Frontend Developer", icon: MonitorSmartphone },
  { value: "Backend Developer", icon: Server },
  { value: "Full Stack Developer", icon: Layers },
  { value: "Data Analyst", icon: BarChart3 },
];

interface RoleSelectorProps {
  value: Role | null;
  onChange: (role: Role) => void;
}

export function RoleSelector({ value, onChange }: RoleSelectorProps) {
  return (
    <div className="grid gap-2.5 sm:grid-cols-2">
      {roles.map(({ value: role, icon: Icon }) => {
        const selected = value === role;
        return (
          <button
            key={role}
            type="button"
            onClick={() => onChange(role)}
            aria-pressed={selected}
            className={cn(
              "flex items-center gap-3 rounded-md border px-4 py-3 text-left transition-colors",
              selected
                ? "border-ace bg-ace/[0.07] text-ink-primary"
                : "border-border bg-base-surface text-ink-secondary hover:border-ink-tertiary"
            )}
          >
            <Icon size={16} className={selected ? "text-ace" : "text-ink-tertiary"} />
            <span className="text-[13.5px] font-medium">{role}</span>
          </button>
        );
      })}
    </div>
  );
}

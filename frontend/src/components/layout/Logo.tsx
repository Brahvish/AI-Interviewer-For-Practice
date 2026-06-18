import { Link } from "react-router-dom";

export function Logo({ to = "/" }: { to?: string }) {
  return (
    <Link to={to} className="flex items-center gap-1.5 text-[15px] font-semibold tracking-tight text-ink-primary">
      <span>Interview</span>
      <span className="font-mono text-ace">Ace</span>
    </Link>
  );
}

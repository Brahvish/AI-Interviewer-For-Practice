import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/Button";

export function PublicNavbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-base/80 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-6">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm text-ink-secondary md:flex">
          <a href="#features" className="hover:text-ink-primary transition-colors">
            Features
          </a>
          <a href="#how-it-works" className="hover:text-ink-primary transition-colors">
            How it works
          </a>
          <a href="#faq" className="hover:text-ink-primary transition-colors">
            FAQ
          </a>
        </nav>
        <Link to="/setup">
          <Button size="sm">Start practicing</Button>
        </Link>
      </div>
    </header>
  );
}

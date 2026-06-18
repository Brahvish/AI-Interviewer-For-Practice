import { Link } from "react-router-dom";
import { CornerIndex } from "@/components/ui/CornerIndex";
import { Button } from "@/components/ui/Button";

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5 px-6 text-center">
      <div className="relative flex h-20 w-16 items-center justify-center rounded-lg border border-border bg-base-surface">
        <CornerIndex rank="?" suit="spade" />
        <span className="font-mono text-xl text-ink-tertiary">404</span>
      </div>
      <div>
        <h1 className="text-[1.5rem] font-semibold text-ink-primary">Page not found</h1>
        <p className="mt-1.5 text-[14px] text-ink-secondary">
          That page doesn&apos;t exist, or the session it pointed to is gone.
        </p>
      </div>
      <Link to="/">
        <Button variant="secondary">Back to home</Button>
      </Link>
    </div>
  );
}

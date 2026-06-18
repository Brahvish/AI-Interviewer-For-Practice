import { Logo } from "@/components/layout/Logo";

export function Footer() {
  return (
    <footer className="py-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-3 px-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <Logo />
        <p className="text-[13px] text-ink-tertiary">
          Built to run entirely offline, on a local Gemma 3 model via Ollama.
        </p>
      </div>
    </footer>
  );
}

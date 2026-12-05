import { Check } from "lucide-react";
import { Logo } from "./Nav";

export default function AuthShell({
  title,
  pitch,
  children,
}: {
  title: string;
  pitch: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-border bg-card/80 backdrop-blur-xl">
        <div className="mx-auto flex h-[4.75rem] max-w-[90rem] items-center justify-between px-5 sm:px-8">
          <Logo />
        </div>
      </header>

      <main className="mx-auto grid max-w-[80rem] items-center gap-12 px-5 pb-20 pt-12 md:grid-cols-[1fr_27rem] md:gap-20 md:pt-20">
        <div className="hidden md:block">
          <span className="inline-flex items-center gap-2 rounded-full border border-ember/15 bg-ember-tint px-3.5 py-1.5 text-xs font-semibold text-ember-deep">
            Твоят личен учебен план
          </span>
          <h1 className="mt-6 max-w-lg font-display text-5xl font-extrabold leading-[1.08] tracking-tight text-ink">
            {title}
          </h1>
          <p className="mt-5 max-w-md text-lg leading-8 text-ink-soft">{pitch}</p>

          <div className="mt-9 grid max-w-md gap-4">
            {[
              "Автоматично оценяване по официалната скала на МОН",
              "Подробни решения и интерактивна тетрадка за чернова",
            ].map((text) => (
              <div key={text} className="flex items-center gap-3 text-sm font-medium text-ink-soft">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ember-tint text-ember">
                  <Check className="h-4 w-4" />
                </span>
                {text}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h1 className="mb-7 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink md:hidden">
            {title}
          </h1>
          {children}
        </div>
      </main>
    </div>
  );
}

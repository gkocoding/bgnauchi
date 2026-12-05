import {
  ArrowRight,
  BookOpenCheck,
  Check,
  CheckCircle2,
  Clock3,
  Target,
  TrendingUp,
} from "lucide-react";
import Link from "@/bg/components/AppLink";
import Nav from "@/bg/components/Nav";
import GradeMap from "@/bg/components/GradeMap";
import DailyChallenge from "@/bg/components/DailyChallenge";
import { useAuthName } from "@/bg/lib/useAuth";

const STEPS = [
  {
    n: "01",
    icon: Target,
    title: "Избери клас и предмет",
    text: "Започни от своя клас, после избери Математика или БЕЛ и наличния тест.",
  },
  {
    n: "02",
    icon: BookOpenCheck,
    title: "Решавай в свое темпо",
    text: "Отговаряш въпрос по въпрос, с ясна навигация и без излишни разсейвания.",
  },
  {
    n: "03",
    icon: TrendingUp,
    title: "Виж резултата и грешките",
    text: "Получаваш проверка веднага и можеш да разгледаш решението на всяка задача.",
  },
];

const DEMO_ANSWERS = [
  ["А", "5"],
  ["Б", "13"],
  ["В", "1"],
  ["Г", "−1"],
] as const;

export default function Home() {
  const username = useAuthName();
  const authed = username !== null;

  return (
    <>
      <Nav />
      <main id="main-content">
        <section className="hero-surface border-b border-border">
          <div className="mx-auto grid max-w-[90rem] items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1fr_0.92fr] lg:gap-20 lg:py-24">
            <div>
              <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-semibold text-ink-soft shadow-soft-sm">
                <span className="h-2 w-2 rounded-full bg-ember" aria-hidden="true" />
                Безплатна подготовка за НВО и ДЗИ
              </p>

              <h1 className="max-w-3xl font-display text-[2.65rem] font-extrabold leading-[1.06] tracking-[-0.05em] text-ink sm:text-6xl lg:text-[4.15rem]">
                Избери своя клас.
                <span className="mt-1 block text-ember">Започни да решаваш.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-ink-soft sm:text-lg">
                Избери своя клас и разгледай наличните тестове по Математика и БЕЛ — с проверка
                веднага и разбираеми решения.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="#klas-map" className="btn group sm:min-w-48">
                  Избери своя клас
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link href={authed ? "/profile" : "/register"} className="btn btn-white">
                  {authed ? "Към моя панел" : "Създай безплатен профил"}
                </Link>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-ink-soft">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-ember" aria-hidden="true" /> Безплатен профил
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-ember" aria-hidden="true" /> Без банкова карта
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-ember" aria-hidden="true" /> Резултат веднага
                </span>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[34rem] rounded-3xl border border-border bg-card p-5 shadow-soft sm:p-7">
              <div className="flex items-center justify-between gap-4 border-b border-border pb-5">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-ember-tint text-ember-deep">
                    <BookOpenCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-ink-soft">Примерен тест</p>
                    <p className="font-display text-sm font-extrabold text-ink">Математика · 7. клас</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-paper px-2.5 py-1.5 text-xs font-semibold text-ink-soft">
                  <Clock3 className="h-3.5 w-3.5" aria-hidden="true" /> 24:18
                </span>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-paper-deep">
                  <div className="h-full w-[65%] rounded-full bg-ember" />
                </div>
                <span className="text-xs font-bold text-ink-soft">13 / 20</span>
              </div>

              <div className="mt-6 rounded-2xl bg-paper p-4 sm:p-5">
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-ink-muted">
                  Въпрос 13
                </p>
                <p className="mt-2 font-display text-sm font-bold leading-6 text-ink sm:text-base">
                  Колко е стойността на израза 3² − 2 · (5 − 7)?
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  {DEMO_ANSWERS.map(([letter, value]) => (
                    <div
                      key={letter}
                      className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-sm font-semibold ${
                        letter === "Б"
                          ? "border-ember bg-ember-tint text-ember-deep"
                          : "border-border bg-card text-ink"
                      }`}
                    >
                      <span
                        className={`grid h-6 w-6 place-items-center rounded-md text-[0.68rem] font-bold ${
                          letter === "Б" ? "bg-ember text-card" : "bg-paper-deep text-ink-soft"
                        }`}
                      >
                        {letter}
                      </span>
                      {value}
                      {letter === "Б" && (
                        <CheckCircle2 className="ml-auto h-4 w-4" aria-label="Избран отговор" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <p className="mt-5 text-center text-xs text-ink-soft">
                Така изглежда решаването на тест в БГНаучи
              </p>
            </div>
          </div>
        </section>

        <section id="klas-map" className="scroll-mt-24 border-b border-border bg-card">
          <div className="mx-auto max-w-[80rem] px-5 py-16 sm:px-8 sm:py-20">
            <div className="mb-8 max-w-2xl sm:mb-10">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-ember-deep">
                Започни оттук
              </p>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Кой клас завършваш?
              </h2>
              <p className="mt-3 text-sm leading-7 text-ink-soft sm:text-base">
                Избери клас. На следващата стъпка ще избереш предмет и тест.
              </p>
            </div>
            <GradeMap />
          </div>
        </section>

        {authed && <DailyChallenge />}

        <section id="kak-raboti" className="scroll-mt-24 border-b border-border">
          <div className="mx-auto max-w-[80rem] px-5 py-16 sm:px-8 sm:py-20">
            <div className="mb-8 max-w-2xl sm:mb-10">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-ember-deep">
                Как работи
              </p>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Три прости стъпки
              </h2>
            </div>
            <ol className="grid gap-4 md:grid-cols-3">
              {STEPS.map((step) => (
                <li key={step.n} className="rounded-2xl border border-border bg-card p-6 shadow-soft-sm">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-ember-tint text-ember-deep">
                      <step.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-xs font-extrabold text-ink-muted">{step.n}</span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-extrabold text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-ink-soft">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-card">
          <div className="mx-auto max-w-[80rem] px-5 py-14 sm:px-8 sm:py-16">
            <div className="flex flex-col items-start justify-between gap-7 rounded-3xl bg-ink px-7 py-9 text-card sm:px-10 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                  {authed ? "Продължи подготовката си" : "Запазвай резултатите и напредъка си"}
                </h2>
                <p className="mt-3 text-sm leading-7 text-card/70">
                  {authed
                    ? "Виж решените тестове, слабите теми и следващата си стъпка."
                    : "Създай безплатен профил, за да пазиш историята на тестовете и да следиш развитието си."}
                </p>
              </div>
              <Link href={authed ? "/profile" : "/register"} className="btn btn-white group shrink-0">
                {authed ? "Към моя панел" : "Създай профил"}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

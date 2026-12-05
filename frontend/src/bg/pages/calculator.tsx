import { useState } from "react";
import Nav from "@/bg/components/Nav";

const GRADE_TO_POINTS: Record<number, number> = { 6: 50, 5: 39, 4: 26, 3: 15 };

export default function CalculatorPage() {
  const [belPoints, setBelPoints] = useState(75);
  const [matPoints, setMatPoints] = useState(75);
  const [belWeight, setBelWeight] = useState(2);
  const [matWeight, setMatWeight] = useState(2);
  const [diplomaGrade1, setDiplomaGrade1] = useState(6);
  const [diplomaGrade2, setDiplomaGrade2] = useState(6);

  const totalBal =
    belPoints * belWeight +
    matPoints * matWeight +
    (GRADE_TO_POINTS[diplomaGrade1] || 50) +
    (GRADE_TO_POINTS[diplomaGrade2] || 50);

  return (
    <>
      <Nav />
      <main id="main-content" className="mx-auto max-w-6xl px-5 pb-24 pt-8 sm:px-8">
        <header className="mb-9 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-ember-deep">
            НВО след 7. клас
          </p>
          <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Калкулатор на бал
          </h1>
          <p className="mt-3 text-base leading-7 text-ink-soft">
            Изчисли състезателния си бал до 500 точки според избраната формула. Резултатът е само
            изчисление и не гарантира прием.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <section className="sheet space-y-7 p-6 sm:p-8" aria-label="Данни за изчислението">
            <div>
              <div className="mb-2 flex justify-between gap-4 font-display text-sm font-extrabold">
                <label htmlFor="bel-points">Точки от НВО по БЕЛ (0–100)</label>
                <span className="text-ember-deep">{belPoints} т.</span>
              </div>
              <input
                id="bel-points"
                type="range"
                min={0}
                max={100}
                value={belPoints}
                onChange={(e) => setBelPoints(Number(e.target.value))}
                className="min-h-11 w-full accent-ember"
              />
            </div>
            <div>
              <div className="mb-2 flex justify-between gap-4 font-display text-sm font-extrabold">
                <label htmlFor="mat-points">Точки от НВО по Математика (0–100)</label>
                <span className="text-ember-deep">{matPoints} т.</span>
              </div>
              <input
                id="mat-points"
                type="range"
                min={0}
                max={100}
                value={matPoints}
                onChange={(e) => setMatPoints(Number(e.target.value))}
                className="min-h-11 w-full accent-ember"
              />
            </div>
            <div>
              <label
                htmlFor="formula"
                className="mb-1.5 block font-display text-xs font-bold text-ink"
              >
                Формула за профила
              </label>
              <select
                id="formula"
                value={`${belWeight}-${matWeight}`}
                onChange={(e) => {
                  const [b, m] = e.target.value.split("-").map(Number);
                  setBelWeight(b ?? 1);
                  setMatWeight(m ?? 1);
                }}
                className="field font-display text-sm font-semibold"
              >
                <option value="2-2">2×БЕЛ + 2×МАТ</option>
                <option value="1-3">1×БЕЛ + 3×МАТ</option>
                <option value="3-1">3×БЕЛ + 1×МАТ</option>
              </select>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="diploma-grade-1"
                  className="mb-1.5 block font-display text-xs font-bold text-ink"
                >
                  Първа оценка от свидетелството
                </label>
                <select
                  id="diploma-grade-1"
                  value={diplomaGrade1}
                  onChange={(e) => setDiplomaGrade1(Number(e.target.value))}
                  className="field font-display text-sm font-semibold"
                >
                  <option value={6}>Отличен 6 · 50 т.</option>
                  <option value={5}>Мн. добър 5 · 39 т.</option>
                  <option value={4}>Добър 4 · 26 т.</option>
                  <option value={3}>Среден 3 · 15 т.</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="diploma-grade-2"
                  className="mb-1.5 block font-display text-xs font-bold text-ink"
                >
                  Втора оценка от свидетелството
                </label>
                <select
                  id="diploma-grade-2"
                  value={diplomaGrade2}
                  onChange={(e) => setDiplomaGrade2(Number(e.target.value))}
                  className="field font-display text-sm font-semibold"
                >
                  <option value={6}>Отличен 6 · 50 т.</option>
                  <option value={5}>Мн. добър 5 · 39 т.</option>
                  <option value={4}>Добър 4 · 26 т.</option>
                  <option value={3}>Среден 3 · 15 т.</option>
                </select>
              </div>
            </div>
          </section>

          <section
            className="sheet dashboard-grid flex flex-col items-center justify-center bg-ink p-8 text-center text-card"
            aria-live="polite"
          >
            <p className="font-display text-sm font-bold uppercase tracking-wide text-card/75">
              Твоят състезателен бал
            </p>
            <div className="my-4 font-display text-7xl font-extrabold leading-none">
              {totalBal.toFixed(1)}
              <span className="text-2xl text-card/75"> / 500</span>
            </div>
            <p className="max-w-xs text-sm leading-6 text-card/75">
              {belWeight}×{belPoints} + {matWeight}×{matPoints} +{" "}
              {GRADE_TO_POINTS[diplomaGrade1] || 50} + {GRADE_TO_POINTS[diplomaGrade2] || 50}
            </p>
          </section>
        </div>

        <section className="mt-10" aria-labelledby="formula-help">
          <h2 id="formula-help" className="font-display text-2xl font-extrabold text-ink">
            Как се смята
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <div className="sheet p-5">
              <span className="font-display text-2xl font-extrabold text-ember-deep">01</span>
              <h3 className="mt-2 font-display font-extrabold text-ink">Умножи точките</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">
                Точките от БЕЛ и Математика се умножават по коефициентите на избраната формула.
              </p>
            </div>
            <div className="sheet p-5">
              <span className="font-display text-2xl font-extrabold text-ember-deep">02</span>
              <h3 className="mt-2 font-display font-extrabold text-ink">Добави оценките</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">
                Двете оценки от свидетелството се преобразуват в точки и се прибавят.
              </p>
            </div>
            <div className="sheet p-5">
              <span className="font-display text-2xl font-extrabold text-ember-deep">03</span>
              <h3 className="mt-2 font-display font-extrabold text-ink">
                Провери официалните правила
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">
                Формулата и праговете за прием зависят от училището и годината. Провери актуалната
                информация в официалното обявление.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

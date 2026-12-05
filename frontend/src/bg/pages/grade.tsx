import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { API_BASE } from "@/bg/lib/config";
import Link from "@/bg/components/AppLink";
import Nav from "@/bg/components/Nav";
import Crumbs from "@/bg/components/Crumbs";
import SubjectIcon from "@/bg/components/SubjectIcon";
import { gradeLabel, metaFor } from "@/bg/lib/subjects";
import Loader from "@/bg/components/Loader";

type Subject = { id: number; name: string };
type Exam = {
  id: number;
  title: string;
  exam_type: string;
  grade: number;
  subject: Subject;
  question_count: number;
};

async function getExams(grade: string): Promise<Exam[]> {
  const res = await fetch(`${API_BASE}/api/exams/?grade=${grade}`);
  if (!res.ok) return [];
  return res.json();
}

function getUniqueSubjects(exams: Exam[]): (Subject & { tests: number })[] {
  const map = new Map<number, Subject & { tests: number }>();
  for (const exam of exams) {
    if (!exam.subject) continue;
    const found = map.get(exam.subject.id);
    if (found) found.tests += 1;
    else map.set(exam.subject.id, { ...exam.subject, tests: 1 });
  }
  return Array.from(map.values());
}

function testsWord(n: number) {
  return n === 1 ? "1 тест" : `${n} теста`;
}

export default function KlasPage({ grade }: { grade: string }) {
  const [exams, setExams] = useState<Exam[] | null>(null);

  useEffect(() => {
    setExams(null);
    getExams(grade)
      .then(setExams)
      .catch(() => setExams([]));
  }, [grade]);

  if (exams === null) {
    return (
      <>
        <Nav />
        <Loader />
      </>
    );
  }

  const subjects = getUniqueSubjects(exams);

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-[80rem] px-5 pb-20 pt-8 sm:px-8 sm:pt-10">
        <Crumbs items={[{ label: "Начало", href: "/" }, { label: `${grade}. клас` }]} />

        <header className="mb-8 flex items-center gap-4 border-b border-border pb-8 sm:gap-5">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ember-tint font-display text-xl font-extrabold text-ember-deep sm:h-16 sm:w-16 sm:text-2xl">
            {grade}
          </span>
          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-ember-deep">
              Стъпка 2 от 3 · {gradeLabel(grade)}
            </p>
            <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
              Избери предмет
            </h1>
            <p className="mt-2 text-sm leading-6 text-ink-soft">
              След това ще видиш наличните тестове за {grade}. клас.
            </p>
          </div>
        </header>

        {subjects.length === 0 ? (
          <div className="sheet mx-auto max-w-xl border-dashed p-10 text-center">
            <p className="mb-2 font-display text-xl font-bold">Все още няма предмети за този клас</p>
            <p className="mb-7 text-sm leading-7 text-ink-soft">
              В момента няма налични тестове за този клас. Можеш да избереш друг клас.
            </p>
            <Link href="/#klas-map" className="btn btn-white">
              Избери друг клас
            </Link>
          </div>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject, i) => {
              const sm = metaFor(subject.name, i);
              return (
                <li key={subject.id}>
                  <Link
                    href={`/klas/${grade}/${subject.id}`}
                    className="group flex min-h-56 flex-col rounded-2xl border border-border bg-card p-6 shadow-soft-sm transition hover:-translate-y-0.5 hover:border-ember/30 hover:shadow-soft"
                  >
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-ember-tint text-ember-deep">
                      <SubjectIcon kind={sm.icon} name={subject.name} className="h-6 w-6" />
                    </span>
                    <span className="mt-5 block font-display text-xl font-extrabold leading-snug text-ink">
                      {subject.name}
                    </span>
                    <span className="mt-2 block text-sm font-medium text-ink-soft">
                      {testsWord(subject.tests)}
                    </span>
                    <span className="mt-auto inline-flex items-center gap-2 pt-6 font-display text-sm font-bold text-ember-deep">
                      Виж тестовете
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </main>
    </>
  );
}

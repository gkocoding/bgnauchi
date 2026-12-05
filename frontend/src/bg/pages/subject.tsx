import { useEffect, useState } from "react";
import { API_BASE } from "@/bg/lib/config";
import Link from "@/bg/components/AppLink";
import Nav from "@/bg/components/Nav";
import Crumbs from "@/bg/components/Crumbs";
import SubjectIcon from "@/bg/components/SubjectIcon";
import { examTypeLabel, metaFor } from "@/bg/lib/subjects";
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
type SubjectData = { exams: Exam[]; subjectName: string | null };

async function getExamsForSubject(grade: string, subjectId: string): Promise<SubjectData> {
  const res = await fetch(`${API_BASE}/api/exams/?grade=${grade}&subject=${subjectId}`);
  if (!res.ok) return { exams: [], subjectName: null };
  const exams: Exam[] = await res.json();
  return { exams, subjectName: exams[0]?.subject.name ?? null };
}

function questionsWord(n: number) {
  return n === 1 ? "1 въпрос" : `${n} въпроса`;
}

export default function SubjectPage({ grade, subject }: { grade: string; subject: string }) {
  const [data, setData] = useState<SubjectData | null>(null);

  useEffect(() => {
    setData(null);
    getExamsForSubject(grade, subject)
      .then(setData)
      .catch(() => setData({ exams: [], subjectName: null }));
  }, [grade, subject]);

  if (data === null) {
    return (
      <>
        <Nav />
        <Loader />
      </>
    );
  }

  const { exams, subjectName } = data;
  const sm = metaFor(subjectName ?? "", Number(subject) || 0);

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-[80rem] px-5 pb-20 pt-8 sm:px-8 sm:pt-10">
        <Crumbs
          items={[
            { label: "Начало", href: "/" },
            { label: `${grade}. клас`, href: `/klas/${grade}` },
            { label: subjectName ?? "Предмет" },
          ]}
        />

        <header className="mb-8 flex items-center gap-4 border-b border-border pb-8 sm:gap-5">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ember-tint text-ember-deep sm:h-16 sm:w-16">
            <SubjectIcon
              kind={sm.icon}
              name={subjectName ?? "?"}
              className="h-7 w-7 sm:h-8 sm:w-8"
            />
          </span>
          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-ember-deep">
              Стъпка 3 от 3 · {grade}. клас
            </p>
            <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
              {subjectName ?? "Предмет"}
            </h1>
            <p className="mt-2 text-sm leading-6 text-ink-soft">
              Избери тест, за да започнеш. Ще видиш резултата си след приключване.
            </p>
          </div>
        </header>

        {exams.length === 0 ? (
          <div className="sheet mx-auto max-w-xl border-dashed p-10 text-center">
            <p className="mb-2 font-display text-xl font-bold">
              Все още няма тестове по този предмет
            </p>
            <p className="mb-7 text-sm leading-7 text-ink-soft">
              В момента няма налични тестове по този предмет. Можеш да избереш друг предмет.
            </p>
            <Link href={`/klas/${grade}`} className="btn btn-white">
              Избери друг предмет
            </Link>
          </div>
        ) : (
          <div>
            <p className="mb-4 text-sm font-semibold text-ink-soft">
              Налични тестове: {exams.length}
            </p>
            <ul className="space-y-3">
              {exams.map((exam) => (
                <li key={exam.id}>
                  <Link href={`/test/${exam.id}`} className="ticket">
                    <div className="px-5 py-5 sm:px-6">
                      <span className="mb-3 inline-block rounded-lg bg-ember-tint px-2.5 py-1 text-xs font-semibold text-ember-deep">
                        {examTypeLabel(exam.exam_type)}
                      </span>
                      <div className="font-display text-lg font-extrabold leading-snug text-ink">
                        {exam.title}
                      </div>
                      <div className="mt-2 text-sm text-ink-soft">
                        {questionsWord(exam.question_count)}
                      </div>
                    </div>
                    <div className="stub">
                      <span>Започни</span>
                      <svg viewBox="0 0 24 24" className="arrow h-5 w-5" aria-hidden="true">
                        <path
                          d="M4 12h15M13 5l7 7-7 7"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </main>
    </>
  );
}

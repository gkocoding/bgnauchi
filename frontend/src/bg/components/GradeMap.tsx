import { ArrowRight, BookOpen } from "lucide-react";
import Link from "@/bg/components/AppLink";

const GRADES = [
  {
    grade: 7,
    badge: "НВО",
    title: "7. клас",
    description: "Национално външно оценяване и прием в гимназия",
    subjects: ["Математика", "БЕЛ"],
  },
  {
    grade: 10,
    badge: "НВО",
    title: "10. клас",
    description: "Национално външно оценяване в гимназиален етап",
    subjects: ["Математика", "БЕЛ"],
  },
  {
    grade: 12,
    badge: "ДЗИ",
    title: "12. клас",
    description: "Държавен зрелостен изпит — матура",
    subjects: ["БЕЛ", "Математика"],
  },
];

export default function GradeMap() {
  return (
    <ol className="grid gap-4 md:grid-cols-3">
      {GRADES.map((grade) => (
        <li key={grade.grade}>
          <Link
            href={`/klas/${grade.grade}`}
            aria-label={`Избери ${grade.title} — ${grade.description}`}
            className="group flex h-full min-h-56 flex-col rounded-2xl border border-border bg-paper p-5 transition duration-200 hover:-translate-y-0.5 hover:border-ember/30 hover:bg-card hover:shadow-soft sm:p-6"
          >
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-ember-tint font-display text-lg font-extrabold text-ember-deep">
                {grade.grade}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-ember-deep">
                  {grade.badge}
                </p>
                <h3 className="mt-1 font-display text-xl font-extrabold text-ink">{grade.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-soft">{grade.description}</p>
              </div>
            </div>

            <div className="mt-auto flex flex-wrap items-end justify-between gap-4 border-t border-border pt-5">
              <span className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-soft">
                <BookOpen className="h-4 w-4 text-ember" aria-hidden="true" />
                {grade.subjects.join(" · ")}
              </span>
              <span className="inline-flex items-center gap-2 font-display text-sm font-bold text-ember-deep">
                Избери клас
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ol>
  );
}

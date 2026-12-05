import { useMemo, useState } from "react";
import { renderTextWithMath } from "@/bg/components/MathText";

export type Passage = { id: number; title: string; text: string };

/** Текст за четене: номерирани абзаци, маркиране с клик и размер на шрифта. */
export function PassagePanel({ passage }: { passage: Passage }) {
    const paragraphs = useMemo(
        () => passage.text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean),
        [passage.text],
    );
    const [marked, setMarked] = useState<Record<number, boolean>>({});
    const [size, setSize] = useState(1);
    const sizes = ["text-[0.95rem]", "text-base", "text-lg", "text-xl"];

    return (
        <section
            aria-label="Текст за четене"
            className="sheet flex max-h-[calc(100vh-8rem)] flex-col overflow-hidden p-0 lg:sticky lg:top-24"
        >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/90 px-5 py-3">
                <div className="min-w-0">
                    <p className="font-display text-[11px] font-bold uppercase tracking-wider text-blue-700">Текст за четене</p>
                    {passage.title && <h3 className="truncate font-display text-sm font-extrabold text-slate-950">{passage.title}</h3>}
                </div>
                <div className="flex items-center gap-1" role="group" aria-label="Размер на текста">
                    <button type="button" className="btn btn-white px-2.5 py-1 text-xs" onClick={() => setSize((s) => Math.max(0, s - 1))} aria-label="По-малък текст">A−</button>
                    <button type="button" className="btn btn-white px-2.5 py-1 text-xs" onClick={() => setSize((s) => Math.min(3, s + 1))} aria-label="По-голям текст">A+</button>
                </div>
            </div>
            <p className="border-b border-slate-100 px-5 py-2 text-xs text-slate-500">
                Натисни абзац, за да го маркираш — така отбелязваш къде е отговорът.
            </p>
            <div className={`space-y-3 overflow-y-auto px-5 py-4 leading-relaxed text-slate-800 ${sizes[size]}`}>
                {paragraphs.map((p, i) => (
                    <button
                        type="button"
                        key={i}
                        onClick={() => setMarked((m) => ({ ...m, [i]: !m[i] }))}
                        aria-pressed={Boolean(marked[i])}
                        className={`grid w-full grid-cols-[2rem_minmax(0,1fr)] gap-2 rounded-lg px-2 py-1.5 text-left transition-colors ${
                            marked[i] ? "bg-amber-100 ring-1 ring-amber-300" : "hover:bg-slate-50"
                        }`}
                    >
                        <span className="pt-0.5 font-display text-xs font-bold text-slate-400">{i + 1}</span>
                        <span className="whitespace-pre-line">{renderTextWithMath(p)}</span>
                    </button>
                ))}
            </div>
        </section>
    );
}

const countWords = (t: string) => (t.trim() ? t.trim().split(/\s+/).length : 0);

/** Разширен отговор: поле за писане; оценява се след предаване по ключа на МОН. */
export function OpenAnswer({ id, value, onChange }: { id: number; value: string; onChange: (v: string) => void }) {
    return (
        <div>
            <label htmlFor={`open-${id}`} className="mb-2 block font-display text-xs font-bold uppercase tracking-wider text-slate-500">
                Твоят отговор
            </label>
            <textarea
                id={`open-${id}`}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                rows={6}
                maxLength={4000}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base leading-relaxed text-slate-950 outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
            />
            <p className="mt-2 text-sm text-slate-500">
                След предаване ще видиш отговора по ключа на МОН и ще се оцениш сам. Тази задача не влиза в автоматичния резултат.
            </p>
        </div>
    );
}

/** Есе / преразказ: редактор с брояч на думи и критериите на МОН до него. */
export function EssayEditor({
    id,
    value,
    onChange,
    criteria,
}: {
    id: number;
    value: string;
    onChange: (v: string) => void;
    criteria?: string | undefined;
}) {
    const words = countWords(value);
    const items = (criteria || "").split("\n").map((c) => c.replace(/^[•\-\s]+/, "").trim()).filter(Boolean);
    const [done, setDone] = useState<Record<number, boolean>>({});
    return (
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_17rem]">
            <div>
                <label htmlFor={`essay-${id}`} className="mb-2 block font-display text-xs font-bold uppercase tracking-wider text-slate-500">
                    Твоят текст
                </label>
                <textarea
                    id={`essay-${id}`}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    rows={16}
                    maxLength={20000}
                    spellCheck
                    lang="bg"
                    className="w-full rounded-xl border border-slate-300 bg-white px-5 py-4 font-serif text-[1.05rem] leading-8 text-slate-950 outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                />
                <p className="mt-2 text-sm font-semibold text-slate-600" aria-live="polite">
                    {words} {words === 1 ? "дума" : "думи"}
                </p>
            </div>
            {items.length > 0 && (
                <aside className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <p className="mb-3 font-display text-xs font-extrabold uppercase tracking-wider text-slate-700">Провери се по критериите на МОН</p>
                    <ul className="space-y-2">
                        {items.map((c, i) => (
                            <li key={i}>
                                <label className="flex cursor-pointer items-start gap-2 text-sm text-slate-700">
                                    <input
                                        type="checkbox"
                                        checked={Boolean(done[i])}
                                        onChange={() => setDone((d) => ({ ...d, [i]: !d[i] }))}
                                        className="mt-1 h-4 w-4 shrink-0 accent-blue-600"
                                    />
                                    <span>{c}</span>
                                </label>
                            </li>
                        ))}
                    </ul>
                </aside>
            )}
        </div>
    );
}

/** Чертеж от SVG текст: показва се като картинка, затова не може да изпълнява код. */
export function FigureSvg({ svg, label }: { svg: string; label: string }) {
    const [big, setBig] = useState(false);
    const src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    return (
        <div className="mb-8 flex flex-col items-center">
            <button type="button" onClick={() => setBig((b) => !b)} className="rounded-xl border border-slate-200 bg-white p-4" aria-label={big ? "Намали чертежа" : "Увеличи чертежа"}>
                <img src={src} alt={label} className={big ? "max-h-[36rem] w-[36rem] max-w-full" : "max-h-72 w-80 max-w-full"} />
            </button>
            <span className="mt-2 text-xs text-slate-500">Натисни чертежа, за да го {big ? "намалиш" : "увеличиш"}.</span>
        </div>
    );
}

type Kind = "parabola" | "line" | "sin" | "cos";

/** Интерактивна графика: движиш плъзгачите и виждаш как се мени функцията. */
export function FunctionPlotter() {
    const [kind, setKind] = useState<Kind>("parabola");
    const [a, setA] = useState(1);
    const [b, setB] = useState(0);
    const [c, setC] = useState(0);
    const W = 320, H = 320, R = 8; // от −8 до 8
    const sx = (x: number) => ((x + R) / (2 * R)) * W;
    const sy = (y: number) => H - ((y + R) / (2 * R)) * H;
    const f = (x: number) =>
        kind === "parabola" ? a * x * x + b * x + c : kind === "line" ? a * x + b : kind === "sin" ? a * Math.sin(b === 0 ? x : b * x) + c : a * Math.cos(b === 0 ? x : b * x) + c;
    let d = "";
    let pen = false;
    for (let i = 0; i <= 400; i++) {
        const x = -R + (i / 400) * 2 * R;
        const y = f(x);
        if (!Number.isFinite(y) || Math.abs(y) > 50) { pen = false; continue; }
        d += `${pen ? "L" : "M"}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`;
        pen = true;
    }
    const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1)).replace(".", ",");
    const formula =
        kind === "parabola" ? `y = ${fmt(a)}x² ${b < 0 ? "−" : "+"} ${fmt(Math.abs(b))}x ${c < 0 ? "−" : "+"} ${fmt(Math.abs(c))}` :
        kind === "line" ? `y = ${fmt(a)}x ${b < 0 ? "−" : "+"} ${fmt(Math.abs(b))}` :
        `y = ${fmt(a)}·${kind}(${fmt(b || 1)}x) ${c < 0 ? "−" : "+"} ${fmt(Math.abs(c))}`;
    const disc = b * b - 4 * a * c;
    const vertex = a !== 0 ? { x: -b / (2 * a), y: c - (b * b) / (4 * a) } : null;
    const slider = (label: string, v: number, set: (n: number) => void, min = -5, max = 5) => (
        <label className="grid grid-cols-[1.5rem_minmax(0,1fr)_2.5rem] items-center gap-2 text-sm font-semibold text-slate-700">
            <span>{label}</span>
            <input type="range" min={min} max={max} step={0.5} value={v} onChange={(e) => set(Number(e.target.value))} className="accent-blue-600" aria-label={`Стойност на ${label}`} />
            <span className="text-right tabular-nums">{fmt(v)}</span>
        </label>
    );
    return (
        <div className="space-y-3">
            <div className="flex flex-wrap gap-1" role="group" aria-label="Вид функция">
                {([["parabola", "Парабола"], ["line", "Права"], ["sin", "sin"], ["cos", "cos"]] as [Kind, string][]).map(([k, l]) => (
                    <button key={k} type="button" onClick={() => setKind(k)} aria-pressed={kind === k}
                        className={`rounded-lg px-3 py-1.5 font-display text-xs font-bold ${kind === k ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}>
                        {l}
                    </button>
                ))}
            </div>
            <p className="font-display text-base font-extrabold text-slate-950">{formula}</p>
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-sm rounded-xl border border-slate-200 bg-white" role="img" aria-label={`Графика на ${formula}`}>
                {Array.from({ length: 2 * R + 1 }, (_, i) => i - R).map((t) => (
                    <g key={t}>
                        <line x1={sx(t)} y1={0} x2={sx(t)} y2={H} stroke="#eef2f7" />
                        <line x1={0} y1={sy(t)} x2={W} y2={sy(t)} stroke="#eef2f7" />
                    </g>
                ))}
                <line x1={0} y1={sy(0)} x2={W} y2={sy(0)} stroke="#64748b" />
                <line x1={sx(0)} y1={0} x2={sx(0)} y2={H} stroke="#64748b" />
                <path d={d} fill="none" stroke="#2563eb" strokeWidth={2.5} />
                {kind === "parabola" && vertex && Math.abs(vertex.y) < R && (
                    <circle cx={sx(vertex.x)} cy={sy(vertex.y)} r={4} fill="#0f172a" />
                )}
            </svg>
            {slider("a", a, setA)}
            {slider(kind === "sin" || kind === "cos" ? "k" : "b", b, setB)}
            {kind !== "line" && slider("c", c, setC)}
            {kind === "parabola" && (
                <p className="text-sm text-slate-600">
                    D = {fmt(disc)} → {a === 0 ? "това е права" : disc > 0 ? "2 пресечни точки с оста x" : disc === 0 ? "1 допирна точка" : "не пресича оста x"}
                    {vertex && a !== 0 ? ` · връх (${fmt(vertex.x)}; ${fmt(vertex.y)})` : ""}
                </p>
            )}
        </div>
    );
}

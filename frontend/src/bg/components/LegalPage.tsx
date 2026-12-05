import type { ReactNode } from "react";
import Nav from "@/bg/components/Nav";
import { BUSINESS } from "@/bg/lib/business";

export default function LegalPage({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <>
      <Nav />
      <main id="main-content" className="mx-auto max-w-5xl px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
        <header className="border-b border-border pb-9">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-ember-deep">{eyebrow}</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-ink-soft">{intro}</p>
          <p className="mt-4 text-xs font-semibold text-ink-soft">
            В сила от {BUSINESS.effectiveDate}
          </p>
        </header>
        <div className="legal-copy mt-10">{children}</div>
      </main>
    </>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-9">
      <h2 className="mb-3 font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
        {title}
      </h2>
      <div className="space-y-3 text-sm leading-7 text-ink-soft sm:text-base sm:leading-8">
        {children}
      </div>
    </section>
  );
}

export function BusinessDetails() {
  return (
    <address className="rounded-2xl border border-border bg-card p-5 not-italic">
      <strong className="font-display text-ink">{BUSINESS.name}</strong>
      <br />
      {BUSINESS.location}
      <br />
      <a href={BUSINESS.websiteUrl} className="font-semibold text-ember-deep hover:underline">
        {BUSINESS.website}
      </a>
      <br />
      {BUSINESS.contactEmail ? (
        <a
          href={`mailto:${BUSINESS.contactEmail}`}
          className="font-semibold text-ember-deep hover:underline"
        >
          {BUSINESS.contactEmail}
        </a>
      ) : (
        "Контактният имейл предстои да бъде потвърден."
      )}
    </address>
  );
}

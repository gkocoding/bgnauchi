import Link from "@/bg/components/AppLink";
import { Logo } from "@/bg/components/Nav";
import { BUSINESS, CONTACT_PENDING } from "@/bg/lib/business";

const LEGAL_LINKS = [
  ["/privacy", "Поверителност"],
  ["/terms", "Условия"],
  ["/refunds", "Възстановяване"],
  ["/cookies", "Бисквитки"],
  ["/data-deletion", "Изтриване на данни"],
] as const;

export function openCookieSettings() {
  window.dispatchEvent(new Event("open-cookie-settings"));
}

export default function SiteFooter() {
  return (
    <footer className="site-footer border-t border-border bg-card">
      <div className="mx-auto max-w-[90rem] px-5 py-10 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-6 text-ink-soft">
              Онлайн подготовка за НВО и ДЗИ по Математика и БЕЛ.
            </p>
            <address className="mt-4 text-sm not-italic leading-6 text-ink-soft">
              <strong className="font-display text-ink">{BUSINESS.name}</strong>
              <br />
              {BUSINESS.location}
              <br />
              <a className="text-ember-deep hover:underline" href={BUSINESS.websiteUrl}>
                {BUSINESS.website}
              </a>
              <br />
              {BUSINESS.contactEmail ? (
                <a
                  className="text-ember-deep hover:underline"
                  href={`mailto:${BUSINESS.contactEmail}`}
                >
                  {BUSINESS.contactEmail}
                </a>
              ) : (
                <span>{CONTACT_PENDING}</span>
              )}
            </address>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <nav aria-label="Правна информация" className="grid content-start gap-2.5">
              <p className="mb-1 font-display text-sm font-extrabold text-ink">Информация</p>
              {LEGAL_LINKS.map(([href, label]) => (
                <Link
                  key={href}
                  href={href}
                  className="w-fit text-sm text-ink-soft hover:text-ember-deep hover:underline"
                >
                  {label}
                </Link>
              ))}
            </nav>
            <div className="grid content-start gap-2.5">
              <p className="mb-1 font-display text-sm font-extrabold text-ink">Твоите настройки</p>
              <button
                type="button"
                onClick={openCookieSettings}
                className="min-h-11 w-fit rounded-lg text-left text-sm text-ink-soft hover:text-ember-deep hover:underline"
              >
                Настройки за бисквитки
              </button>
              <p className="max-w-xs text-xs leading-5 text-ink-soft">
                Можеш да промениш избора си по всяко време, без да губиш достъп до сайта.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-5 text-xs text-ink-soft">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. Всички права запазени.</p>
          <a className="font-semibold text-ink hover:text-ember-deep hover:underline" href={BUSINESS.websiteUrl}>
            {BUSINESS.website}
          </a>
        </div>
      </div>
    </footer>
  );
}

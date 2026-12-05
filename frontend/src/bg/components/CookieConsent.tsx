import { useEffect, useRef, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { useRouterState } from "@tanstack/react-router";
import { Cookie, ShieldCheck } from "lucide-react";
import Link from "@/bg/components/AppLink";
import { Switch } from "@/components/ui/switch";
import { needsAnswer, onConsentChange, readChoice, saveChoices, type Choice } from "@/lib/consent";

const POLICY_ROUTES = ["/privacy", "/cookies", "/terms", "/refunds", "/data-deletion"];

export default function CookieConsent() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState<Choice>("denied");
  const [gpc, setGpc] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setGpc(
      (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true,
    );
    void needsAnswer(["analytics"]).then((needed) => {
      if (needed) setOpen(true);
    });
    const openSettings = () => {
      setAnalytics(readChoice("analytics") ?? "denied");
      setSettings(true);
      setOpen(true);
    };
    window.addEventListener("open-cookie-settings", openSettings);
    const unsubscribe = onConsentChange(() => setAnalytics(readChoice("analytics") ?? "denied"));
    return () => {
      window.removeEventListener("open-cookie-settings", openSettings);
      unsubscribe();
    };
  }, []);

  const plainPanel = POLICY_ROUTES.some((route) => pathname.startsWith(route));
  useEffect(() => {
    if (!open || !plainPanel) return;
    let observer: ResizeObserver | undefined;
    const frame = requestAnimationFrame(() => {
      const panel = panelRef.current;
      if (!panel) return;
      const update = () => {
        document.body.style.paddingBottom = `${panel.offsetHeight}px`;
      };
      update();
      observer = new ResizeObserver(update);
      observer.observe(panel);
    });
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      document.body.style.paddingBottom = "";
    };
  }, [open, plainPanel, settings]);

  function save(choice: Choice) {
    saveChoices({ analytics: choice });
    setOpen(false);
    setSettings(false);
  }

  const content = (
    <div
      ref={panelRef}
      className="max-h-[90dvh] w-full overflow-y-auto rounded-t-3xl border border-border bg-card p-5 text-ink shadow-float sm:rounded-3xl sm:p-6"
    >
      <div className="flex items-start gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ember-tint text-ember-deep">
          <Cookie className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <DialogPrimitive.Title className="font-display text-lg font-extrabold tracking-tight">
            {settings ? "Настройки за бисквитки" : "Ти решаваш какво да измерваме"}
          </DialogPrimitive.Title>
          <DialogPrimitive.Description className="mt-2 text-sm leading-6 text-ink-soft">
            {settings ? (
              "Необходимите функции поддържат работата на сайта. Аналитиката можеш да включиш или изключиш."
            ) : (
              <>
                Броим посещенията, без да те идентифицираме. Ако приемеш, измерваме и кликовете.
                Това ни помага да подобряваме сайта. Прочети{" "}
                <Link href="/privacy" className="font-semibold text-ember-deep underline">
                  политиката за поверителност
                </Link>
                .
              </>
            )}
          </DialogPrimitive.Description>
        </div>
      </div>

      {settings ? (
        <div className="mt-5 space-y-3">
          <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-paper p-4">
            <div>
              <p className="font-display text-sm font-bold">Необходими</p>
              <p className="mt-1 text-xs leading-5 text-ink-soft">
                Вход, сигурност и запазване на избора за бисквитки.
              </p>
            </div>
            <span className="text-xs font-bold text-ink-soft">Винаги активни</span>
          </div>
          <div className="flex items-center justify-between gap-4 rounded-xl border border-border p-4">
            <label htmlFor="analytics-consent" className="cursor-pointer">
              <span className="font-display text-sm font-bold">Статистика на сайта</span>
              <span className="mt-1 block text-xs leading-5 text-ink-soft">
                Броим посещенията, без да те идентифицираме. Измерваме кликове само с разрешение.
              </span>
            </label>
            <Switch
              id="analytics-consent"
              checked={analytics === "granted"}
              disabled={gpc}
              onCheckedChange={(checked) => setAnalytics(checked ? "granted" : "denied")}
              aria-label="Разреши аналитика"
            />
          </div>
          {gpc && (
            <p className="rounded-xl bg-paper p-3 text-xs leading-5 text-ink-soft" role="status">
              Прилагаме сигнала за поверителност на твоя браузър. Аналитичните настройки са
              изключени.
            </p>
          )}
          <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-between">
            <button type="button" className="btn btn-white" onClick={() => setSettings(false)}>
              Назад
            </button>
            <button type="button" className="btn" onClick={() => save(gpc ? "denied" : analytics)}>
              Запази избора
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-5">
          <div className="grid gap-2 sm:grid-cols-2">
            <button type="button" className="btn btn-white w-full" onClick={() => save("denied")}>
              Отхвърли всички
            </button>
            <button type="button" className="btn btn-white w-full" onClick={() => save("granted")}>
              Приеми всички
            </button>
          </div>
          <button
            type="button"
            className="mx-auto mt-3 flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-ink-soft hover:text-ink hover:underline"
            onClick={() => {
              setAnalytics(readChoice("analytics") ?? "denied");
              setSettings(true);
            }}
          >
            Настройки за бисквитки
          </button>
        </div>
      )}
      <div className="mt-3 flex items-center gap-1.5 text-[0.68rem] text-ink-soft">
        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> Без предварително избрани опции.
      </div>
    </div>
  );

  if (!open) return null;

  return (
    <DialogPrimitive.Root open modal={!plainPanel}>
      <DialogPrimitive.Portal>
        {!plainPanel && (
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-ink/45 backdrop-blur-sm" />
        )}
        <DialogPrimitive.Content
          className={
            plainPanel
              ? "fixed inset-x-0 bottom-0 z-50 mx-auto w-full max-w-2xl outline-none sm:p-4"
              : "fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 rounded-3xl outline-none"
          }
          onEscapeKeyDown={(event) => event.preventDefault()}
          onPointerDownOutside={(event) => event.preventDefault()}
        >
          {content}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

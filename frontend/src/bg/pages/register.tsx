import { useState } from "react";
import Link from "@/bg/components/AppLink";
import { useRouter } from "@/bg/lib/navigation";
import { register, login } from "@/bg/lib/auth";
import AuthShell from "@/bg/components/AuthShell";
import { safeNext } from "@/bg/lib/nav";
import { registrationSchema } from "@/bg/lib/registration";

export default function RegisterPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [website, setWebsite] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorCount, setErrorCount] = useState(0);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const parsed = registrationSchema.safeParse({
      username,
      email,
      password,
      termsAccepted,
      ageConfirmed,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Провери попълнените данни.");
      setErrorCount((count) => count + 1);
      return;
    }

    setLoading(true);
    const result = await register(
      parsed.data.username,
      parsed.data.email,
      parsed.data.password,
      website,
    );
    if (!result.success) {
      setError(result.error || "Възникна грешка.");
      setErrorCount((count) => count + 1);
      setLoading(false);
      return;
    }

    const loginResult = await login(parsed.data.username, parsed.data.password);
    setLoading(false);
    router.push(loginResult.success ? (safeNext() ?? "/profile") : "/login");
  }

  return (
    <AuthShell
      title="Започни с профил"
      pitch="Безплатно е. Профилът пази решените тестове, за да виждаш напредъка си."
    >
      <div className="sheet p-7 sm:p-9">
        <h2 className="mb-1 font-display text-2xl font-extrabold text-ink">Регистрация</h2>
        <p className="mb-7 text-sm text-ink-soft">Създай профил, за да пазиш резултатите си</p>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div className="absolute -left-[9999px]" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              type="text"
              id="website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor="username"
              className="mb-1.5 block font-display text-xs font-bold uppercase tracking-wider text-ink-soft"
            >
              Потребителско име
            </label>
            <input
              id="username"
              type="text"
              required
              minLength={3}
              maxLength={150}
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="field"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block font-display text-xs font-bold uppercase tracking-wider text-ink-soft"
            >
              Имейл
            </label>
            <input
              id="email"
              type="email"
              required
              maxLength={254}
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="field"
            />
            <p className="mt-1.5 text-xs leading-5 text-ink-soft">
              Използва се за профила и отговори на твои заявки. Няма маркетингов абонамент.
            </p>
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block font-display text-xs font-bold uppercase tracking-wider text-ink-soft"
            >
              Парола
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                required
                minLength={8}
                maxLength={128}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="field !pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? "Скрий паролата" : "Покажи паролата"}
                className="absolute right-2 top-1/2 grid min-h-11 min-w-11 -translate-y-1/2 place-items-center rounded-lg text-ink-soft transition hover:bg-paper-deep hover:text-ink"
              >
                {showPassword ? (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path
                      d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <line
                      x1="1"
                      y1="1"
                      x2="23"
                      y2="23"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path
                      d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="12" cy="12" r="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-border bg-paper p-4">
            <label
              htmlFor="terms-consent"
              className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-ink-soft"
            >
              <input
                id="terms-consent"
                type="checkbox"
                required
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="mt-1 h-5 w-5 shrink-0 accent-ember"
              />
              <span>
                Прочетох и приемам{" "}
                <Link href="/terms" className="font-semibold text-ember-deep underline">
                  Общите условия
                </Link>{" "}
                и{" "}
                <Link href="/privacy" className="font-semibold text-ember-deep underline">
                  Политиката за поверителност
                </Link>
                .
              </span>
            </label>
            <label
              htmlFor="age-consent"
              className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-ink-soft"
            >
              <input
                id="age-consent"
                type="checkbox"
                required
                checked={ageConfirmed}
                onChange={(e) => setAgeConfirmed(e.target.checked)}
                className="mt-1 h-5 w-5 shrink-0 accent-ember"
              />
              <span>
                На поне 14 години съм, или регистрацията се прави от мой родител/настойник. Ако съм
                под 18 години, имам неговото съгласие.
              </span>
            </label>
          </div>

          {error && (
            <p
              key={errorCount}
              role="alert"
              className="shake rounded-xl border border-destructive/30 bg-pen-tint px-4 py-3 font-display text-sm font-semibold text-destructive"
            >
              {error}
            </p>
          )}
          <button type="submit" disabled={loading} className="btn w-full">
            {loading ? "Регистрираме те…" : "Регистрирай се"}
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-ink-soft">
          Вече имаш профил?{" "}
          <Link href="/login" className="font-display font-bold text-ember-deep hover:underline">
            Влез оттук
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}

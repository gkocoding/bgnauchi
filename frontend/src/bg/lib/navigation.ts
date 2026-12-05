import { useMemo } from "react";
import { useLocation, useParams as useRouterParams, useRouter as useTsRouter } from "@tanstack/react-router";

// Small shims so pages ported from Next.js keep their router calls.
export function useRouter() {
  const router = useTsRouter();
  return useMemo(
    () => ({
      push: (href: string) => router.history.push(href),
      replace: (href: string) => router.history.replace(href),
      back: () => router.history.back(),
    }),
    [router],
  );
}

export function usePathname(): string {
  return useLocation({ select: (l) => l.pathname });
}

export function useSearchParams(): URLSearchParams {
  const search = useLocation({ select: (l) => l.searchStr });
  return useMemo(() => new URLSearchParams(search), [search]);
}

export function useParams(): { id: string } {
  const p = useRouterParams({ strict: false });
  return { id: p.id ?? "" };
}

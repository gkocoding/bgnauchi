import { useEffect, useState } from "react";
import {
  Award,
  BookOpenCheck,
  Calculator,
  GraduationCap,
  LogOut,
  Swords,
  Trophy,
  UserRound,
} from "lucide-react";
import Link from "@/bg/components/AppLink";
import { usePathname, useRouter } from "@/bg/lib/navigation";
import { logout, isLoggedIn } from "@/bg/lib/auth";
import { useAuthName, notifyAuthChange } from "@/bg/lib/useAuth";
import { apiFetch } from "@/bg/lib/api";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

const LINKS = [
  { href: "/profile", label: "Моят панел", icon: UserRound },
  { href: "/#klas-map", label: "Тестове", icon: BookOpenCheck },
  { href: "/homework", label: "Домашни", icon: GraduationCap },
  { href: "/duel", label: "1v1 Дуел", icon: Swords },
  { href: "/leaderboard", label: "Класация", icon: Trophy },
  { href: "/calculator", label: "Калкулатор за бал", icon: Calculator },
] as const;

export function Logo() {
  return (
    <Link
      href="/"
      aria-label="БГНаучи — Начало"
      className="group inline-flex shrink-0 items-center select-none"
    >
      <img
        src="/logo.svg"
        alt="БГНаучи"
        width={58}
        height={42}
        className="h-10 w-16 object-contain transition-transform duration-300 group-hover:-translate-y-0.5"
      />
    </Link>
  );
}

function AppSidebar({
  links,
  name,
  onLogout,
}: {
  links: readonly { href: string; label: string; icon: typeof UserRound }[];
  name: string;
  onLogout: () => void;
}) {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();
  return (
    <Sidebar collapsible="icon" className="app-sidebar border-r border-sidebar-border bg-sidebar">
      <SidebarHeader className="h-[5.25rem] justify-center px-4 group-data-[collapsible=icon]:px-2">
        <div className="flex items-center justify-between gap-2 group-data-[collapsible=icon]:justify-center">
          <div className="group-data-[collapsible=icon]:hidden">
            <Logo />
          </div>
          <span
            className="hidden group-data-[collapsible=icon]:grid h-10 w-10 place-items-center rounded-xl bg-ember-tint text-ember-deep"
            aria-hidden="true"
          >
            <GraduationCap className="h-5 w-5" />
          </span>
        </div>
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent className="px-3 py-5 group-data-[collapsible=icon]:px-2">
        <SidebarGroup className="p-0">
          <SidebarGroupLabel className="mb-2 px-3 font-display text-[0.68rem] font-bold uppercase tracking-[0.14em] text-ink-soft">
            Учебен панел
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1.5">
              {links.map(({ href, label, icon: Icon }) => {
                const active = href === "/#klas-map" ? pathname === "/" : pathname === href;
                return (
                  <SidebarMenuItem key={href}>
                    <SidebarMenuButton
                      asChild
                      isActive={active}
                      tooltip={label}
                      size="lg"
                      className="rounded-xl px-3 font-display text-sm font-semibold data-[active=true]:bg-ember-tint data-[active=true]:text-ember-deep group-data-[collapsible=icon]:!size-11"
                    >
                      <Link
                        href={href}
                        onClick={() => setOpenMobile(false)}
                        aria-current={active ? "page" : undefined}
                      >
                        <Icon className="!h-5 !w-5" aria-hidden="true" />
                        <span>{label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border p-3 group-data-[collapsible=icon]:p-2">
        <div className="mb-2 flex items-center gap-3 rounded-xl bg-paper p-3 group-data-[collapsible=icon]:hidden">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-ink font-display text-xs font-black text-card">
            {name.charAt(0).toUpperCase()}
          </span>
          <span className="min-w-0 flex-1 truncate font-display text-sm font-bold text-ink">
            {name}
          </span>
        </div>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={onLogout}
              tooltip="Изход"
              size="lg"
              className="rounded-xl px-3 font-display text-sm font-semibold text-ink-soft hover:bg-pen-tint hover:text-destructive group-data-[collapsible=icon]:!size-11"
            >
              <LogOut className="!h-5 !w-5" aria-hidden="true" />
              <span>Изход</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

export default function Nav() {
  const router = useRouter();
  const name = useAuthName();
  const loggedIn = name !== null;
  const [role, setRole] = useState<"student" | "teacher" | null>(null);

  useEffect(() => {
    if (!loggedIn || !isLoggedIn()) {
      setRole(null);
      return;
    }
    apiFetch("/api/auth/me/")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setRole(data?.role === "teacher" ? "teacher" : "student"))
      .catch(() => setRole("student"));
  }, [loggedIn]);

  function handleLogout() {
    logout();
    setRole(null);
    notifyAuthChange();
    router.push("/");
  }

  if (!loggedIn) {
    return (
      <header className="sticky top-0 z-40 border-b border-border bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[5.25rem] max-w-[90rem] items-center justify-between gap-3 px-5 sm:px-8">
          <Logo />
          <nav aria-label="Основна навигация" className="hidden items-center gap-1 lg:flex">
            <Link
              href="/#klas-map"
              className="rounded-lg px-4 py-2.5 font-display text-sm font-bold text-ink-soft transition hover:bg-paper-deep hover:text-ink"
            >
              Избери клас
            </Link>
            <Link
              href="/#kak-raboti"
              className="rounded-lg px-4 py-2.5 font-display text-sm font-bold text-ink-soft transition hover:bg-paper-deep hover:text-ink"
            >
              Как работи
            </Link>
            <Link
              href="/calculator"
              className="rounded-lg px-4 py-2.5 font-display text-sm font-bold text-ink-soft transition hover:bg-paper-deep hover:text-ink"
            >
              Калкулатор за бал
            </Link>
          </nav>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              href="/#klas-map"
              className="rounded-lg px-3 py-2.5 font-display text-sm font-bold text-ink-soft transition hover:bg-paper-deep hover:text-ink lg:hidden"
            >
              Класове
            </Link>
            <Link
              href="/login"
              className="rounded-lg px-3 py-2.5 font-display text-sm font-bold text-ink transition hover:bg-paper-deep hover:text-ember-deep sm:px-4"
            >
              Вход
            </Link>
            <Link href="/register" className="btn btn-sm">
              Регистрация
            </Link>
          </div>
        </div>
      </header>
    );
  }

  const links =
    role === "teacher" ? [...LINKS, { href: "/teacher", label: "За учители", icon: Award }] : LINKS;

  return (
    <SidebarProvider
      className="block min-h-0"
      style={
        { "--sidebar-width": "16.5rem", "--sidebar-width-icon": "4.75rem" } as React.CSSProperties
      }
    >
      <AppSidebar links={links} name={name} onLogout={handleLogout} />
      <header className="app-topbar sticky top-0 z-40 border-b border-border bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[5.25rem] max-w-[96rem] items-center justify-between gap-4 px-4 sm:px-7">
          <div className="flex items-center gap-3">
            <SidebarTrigger
              aria-label="Отвори или свий страничното меню"
              className="min-h-11 min-w-11 rounded-xl border border-border bg-card text-ink shadow-soft-sm"
            />
            <div>
              <p className="font-display text-sm font-extrabold text-ink sm:text-base">
                Твоето пространство за подготовка
              </p>
              <p className="hidden text-xs text-ink-soft sm:block">НВО и ДЗИ · Математика и БЕЛ</p>
            </div>
          </div>
          <Link
            href="/profile"
            className="flex min-h-11 items-center gap-2 rounded-xl border border-border bg-card py-1.5 pl-1.5 pr-3 font-display text-xs font-bold text-ink shadow-soft-sm transition hover:border-ember/30"
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-ink text-[11px] font-black text-card">
              {name.charAt(0).toUpperCase()}
            </span>
            <span className="hidden max-w-32 truncate sm:inline">{name}</span>
          </Link>
        </div>
      </header>
    </SidebarProvider>
  );
}

import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import {
  KeyRound,
  LayoutDashboard,
  Menu,
  Minus,
  Settings2,
  Square,
  X,
  type LucideIcon,
} from "lucide-react";

import { BrandLogo, BrandMark } from "@/components/freak-fix/brand";
import { useFreakFix } from "@/components/freak-fix/prototype-context";
import { cn } from "@/lib/utils";

interface NavigationItem {
  to: "/" | "/ativacao" | "/configuracoes";
  label: string;
  icon: LucideIcon;
}

const navigationItems: NavigationItem[] = [
  { to: "/", label: "Visão geral", icon: LayoutDashboard },
  { to: "/ativacao", label: "Ativação", icon: KeyRound },
  { to: "/configuracoes", label: "Configurações", icon: Settings2 },
];

export function AppShell({
  eyebrow,
  title,
  description,
  children,
  headerAction,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  headerAction?: ReactNode;
}) {
  const pathname = useLocation({ select: (location) => location.pathname });
  const { animationsEnabled } = useFreakFix();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      data-animations={animationsEnabled ? "enabled" : "disabled"}
    >
      <div className="flex min-h-screen">
        {mobileMenuOpen && (
          <button
            type="button"
            aria-label="Fechar menu"
            className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        <aside
          id="freak-fix-navigation"
          aria-label="Navegação principal"
          className={cn(
            "fixed inset-y-0 left-0 z-50 flex w-[268px] shrink-0 flex-col border-r border-border bg-sidebar transition-transform duration-300 lg:static lg:translate-x-0",
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="flex h-20 items-center border-b border-sidebar-border px-6">
            <BrandLogo />
          </div>

          <nav className="flex-1 px-4 py-7">
            <p className="px-3 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Navegação
            </p>
            <div className="mt-4 space-y-1.5">
              {navigationItems.map((item) => {
                const isActive = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
                const Icon = item.icon;

                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "group flex items-center gap-3 rounded-lg border px-3 py-3 text-sm font-medium transition-all duration-200",
                      isActive
                        ? "border-primary/20 bg-primary/10 text-foreground shadow-[inset_2px_0_0_var(--primary)]"
                        : "border-transparent text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground",
                    )}
                  >
                    <Icon
                      className={cn(
                        "size-[18px] transition-colors",
                        isActive
                          ? "text-primary"
                          : "text-muted-foreground group-hover:text-foreground",
                      )}
                    />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </nav>

          <div className="p-4">
            <div className="rounded-xl border border-sidebar-border bg-sidebar-accent/50 p-4">
              <div className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-foreground">
                  ATLAS DEV
                </span>
              </div>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">
                Identidade visual aplicada ao Freak FIX.
              </p>
            </div>
            <p className="mt-4 px-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
              Prévia visual · v1.0
            </p>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur-xl sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                aria-label="Abrir menu"
                aria-controls="freak-fix-navigation"
                aria-expanded={mobileMenuOpen}
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground lg:hidden"
                onClick={() => setMobileMenuOpen(true)}
              >
                <Menu className="size-4" />
              </button>
              <div className="lg:hidden">
                <BrandMark className="size-7" />
              </div>
              <div className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground sm:flex">
                <span>Freak FIX</span>
                <span className="text-border">/</span>
                <span className="text-foreground">{title}</span>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <span className="hidden rounded-full border border-border bg-secondary/50 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground sm:inline-flex">
                Protótipo visual
              </span>
              <div className="flex items-center gap-4 text-muted-foreground" aria-hidden="true">
                <Minus className="size-3.5" />
                <Square className="size-3" />
                <X className="size-3.5" />
              </div>
            </div>
          </header>

          <main className="flex-1">
            <div className="mx-auto w-full max-w-[1220px] px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
              <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-primary">
                    {eyebrow}
                  </p>
                  <h1 className="mt-3 font-display text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-[38px]">
                    {title}
                  </h1>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-[15px]">
                    {description}
                  </p>
                </div>
                {headerAction && <div className="shrink-0">{headerAction}</div>}
              </div>

              <div key={pathname} className="animate-fade-in-up">
                {children}
              </div>
            </div>
          </main>

          <footer className="flex flex-col gap-2 border-t border-border px-5 py-4 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <span>Freak FIX · Interface para Windows</span>
            <span>Design by Atlas Dev</span>
          </footer>
        </div>
      </div>
    </div>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  KeyRound,
  Monitor,
  Settings2,
  SlidersHorizontal,
} from "lucide-react";

import { AppShell } from "@/components/freak-fix/app-shell";
import { BrandMark } from "@/components/freak-fix/brand";
import { licenseStateLabels, useFreakFix } from "@/components/freak-fix/prototype-context";
import { StatusBadge, type StatusTone } from "@/components/freak-fix/status-badge";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Visão geral — Freak FIX" },
      {
        name: "description",
        content: "Dashboard principal do Freak FIX com status da licença e acessos rápidos.",
      },
      { property: "og:title", content: "Visão geral — Freak FIX" },
      {
        property: "og:description",
        content: "Dashboard principal do Freak FIX com a identidade visual da Atlas Dev.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

function getLicenseTone(state: keyof typeof licenseStateLabels): StatusTone {
  if (state === "active") return "success";
  if (state === "invalid" || state === "expired") return "danger";
  if (state === "validating") return "accent";
  return "neutral";
}

function Dashboard() {
  const { licenseState, animationsEnabled, showTechnicalDetails } = useFreakFix();
  const isActive = licenseState === "active";
  const licenseLabel = licenseStateLabels[licenseState];

  return (
    <AppShell
      eyebrow="Freak FIX / Dashboard"
      title="Visão geral"
      description="Acompanhe o estado do Freak FIX e acesse as principais áreas do aplicativo."
      headerAction={<StatusBadge tone={getLicenseTone(licenseState)}>{licenseLabel}</StatusBadge>}
    >
      <section className="relative overflow-hidden rounded-2xl border border-border bg-card">
        <div
          className="pointer-events-none absolute -right-20 -top-28 size-80 rounded-full bg-primary/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative p-6 sm:p-8">
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div className="min-w-0">
              <StatusBadge tone={getLicenseTone(licenseState)}>{licenseLabel}</StatusBadge>
              <h2 className="mt-5 max-w-xl font-display text-3xl font-semibold leading-tight tracking-[-0.04em] text-foreground sm:text-4xl">
                {isActive ? "Freak FIX pronto para usar." : "Ative o Freak FIX e comece."}
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-6 text-muted-foreground sm:text-[15px]">
                {isActive
                  ? "Sua licença está ativa. Gerencie as preferências do aplicativo em um só lugar."
                  : "Use sua chave de licença para ativar o aplicativo e liberar o acesso ao Freak FIX."}
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/ativacao"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:bg-primary/90 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <KeyRound className="size-4" />
                  {isActive ? "Gerenciar licença" : "Ativar licença"}
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  to="/configuracoes"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-input bg-secondary/40 px-5 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Settings2 className="size-4 text-muted-foreground" />
                  Abrir configurações
                </Link>
              </div>
            </div>

            <div className="hidden lg:flex lg:size-40 lg:items-center lg:justify-center lg:rounded-2xl lg:border lg:border-primary/20 lg:bg-primary/5">
              <BrandMark className="size-24" />
            </div>
          </div>

          <div className="mt-8 grid gap-5 border-t border-border pt-6 sm:grid-cols-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Aplicativo
              </p>
              <p className="mt-2 font-display text-base font-semibold text-foreground">Freak FIX</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Plataforma
              </p>
              <p className="mt-2 flex items-center gap-2 font-display text-base font-semibold text-foreground">
                <Monitor className="size-4 text-muted-foreground" /> Windows
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Licença
              </p>
              <p className="mt-2 font-display text-base font-semibold text-foreground">
                {licenseLabel}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-4 md:grid-cols-2" aria-label="Acessos rápidos">
        <Link
          to="/ativacao"
          className="group rounded-2xl border border-border bg-card p-5 transition-all duration-200 hover:border-primary/30 hover:bg-accent/40 sm:p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex size-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
              <KeyRound className="size-5" />
            </div>
            <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
          </div>
          <h3 className="mt-5 font-display text-lg font-semibold text-foreground">Ativação</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Revise os estados de validação, licença inválida e licença expirada.
          </p>
        </Link>

        <Link
          to="/configuracoes"
          className="group rounded-2xl border border-border bg-card p-5 transition-all duration-200 hover:border-primary/30 hover:bg-accent/40 sm:p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex size-11 items-center justify-center rounded-xl border border-border bg-secondary text-foreground">
              <SlidersHorizontal className="size-5" />
            </div>
            <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
          </div>
          <h3 className="mt-5 font-display text-lg font-semibold text-foreground">Configurações</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Ajuste as preferências visuais e consulte as informações do aplicativo.
          </p>
        </Link>
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary">
                Primeiros passos
              </p>
              <h2 className="mt-2 font-display text-xl font-semibold text-foreground">
                Comece por aqui
              </h2>
            </div>
            <Check className="size-5 text-muted-foreground" />
          </div>
          <div className="mt-6 space-y-5">
            <div className="flex gap-4">
              <span className="font-mono text-xs font-semibold text-primary">01</span>
              <div>
                <p className="text-sm font-medium text-foreground">Ative sua licença</p>
                <p className="mt-1 text-sm leading-5 text-muted-foreground">
                  Use a chave fornecida com sua licença do Freak FIX.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="font-mono text-xs font-semibold text-primary">02</span>
              <div>
                <p className="text-sm font-medium text-foreground">Ajuste as preferências</p>
                <p className="mt-1 text-sm leading-5 text-muted-foreground">
                  Escolha como a interface deve se comportar.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="font-mono text-xs font-semibold text-primary">03</span>
              <div>
                <p className="text-sm font-medium text-foreground">Acompanhe o status</p>
                <p className="mt-1 text-sm leading-5 text-muted-foreground">
                  Consulte o estado da licença sempre que precisar.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="flex items-center gap-3">
            <Settings2 className="size-5 text-primary" />
            <h2 className="font-display text-xl font-semibold text-foreground">Preferências</h2>
          </div>
          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
              <span className="text-sm text-muted-foreground">Animações</span>
              <span className="font-mono text-xs text-foreground">
                {animationsEnabled ? "Ativadas" : "Desativadas"}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
              <span className="text-sm text-muted-foreground">Detalhes técnicos</span>
              <span className="font-mono text-xs text-foreground">
                {showTechnicalDetails ? "Visíveis" : "Ocultos"}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-muted-foreground">Tema</span>
              <span className="font-mono text-xs text-foreground">Escuro</span>
            </div>
          </div>
          <Link
            to="/configuracoes"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
          >
            Gerenciar preferências <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </AppShell>
  );
}

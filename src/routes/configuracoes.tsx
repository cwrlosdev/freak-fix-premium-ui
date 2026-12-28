import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, KeyRound, Monitor, RotateCcw, Settings2 } from "lucide-react";

import { AppShell } from "@/components/freak-fix/app-shell";
import { licenseStateLabels, useFreakFix } from "@/components/freak-fix/prototype-context";
import { SettingRow } from "@/components/freak-fix/setting-row";
import { StatusBadge, type StatusTone } from "@/components/freak-fix/status-badge";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/configuracoes")({
  head: () => ({
    meta: [
      { title: "Configurações — Freak FIX" },
      {
        name: "description",
        content: "Configurações visuais e informações do aplicativo Freak FIX para Windows.",
      },
      { property: "og:title", content: "Configurações — Freak FIX" },
      {
        property: "og:description",
        content: "Preferências da interface escura do Freak FIX.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SettingsPage,
});

function getLicenseTone(state: keyof typeof licenseStateLabels): StatusTone {
  if (state === "active") return "success";
  if (state === "invalid" || state === "expired") return "danger";
  if (state === "validating") return "accent";
  return "neutral";
}

function SettingsPage() {
  const {
    licenseState,
    animationsEnabled,
    setAnimationsEnabled,
    showTechnicalDetails,
    setShowTechnicalDetails,
    resetPreferences,
  } = useFreakFix();

  return (
    <AppShell
      eyebrow="Freak FIX / Preferências"
      title="Configurações"
      description="Ajuste a apresentação da interface e revise as informações do aplicativo."
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6">
          <section className="rounded-2xl border border-border bg-card p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <Settings2 className="size-5 text-primary" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary">
                  Interface
                </p>
                <h2 className="mt-1 font-display text-xl font-semibold text-foreground">
                  Preferências visuais
                </h2>
              </div>
            </div>
            <div className="mt-7 divide-y divide-border">
              <SettingRow
                id="animations-enabled"
                title="Animações da interface"
                description="Ative transições suaves entre telas, estados e elementos da interface."
                checked={animationsEnabled}
                onCheckedChange={setAnimationsEnabled}
              />
              <SettingRow
                id="technical-details"
                title="Informações técnicas"
                description="Exiba detalhes adicionais para referência visual e implementação."
                checked={showTechnicalDetails}
                onCheckedChange={setShowTechnicalDetails}
              />
            </div>
            <div className="mt-7 border-t border-border pt-5">
              <Button type="button" variant="outline" onClick={resetPreferences}>
                <RotateCcw className="size-4" /> Restaurar padrões
              </Button>
            </div>
          </section>

          {showTechnicalDetails && (
            <section
              className="rounded-2xl border border-border bg-card p-6 sm:p-7"
              aria-live="polite"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary">
                Referência
              </p>
              <h2 className="mt-2 font-display text-xl font-semibold text-foreground">
                Detalhes técnicos
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-secondary/40 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                    Tema
                  </p>
                  <p className="mt-2 font-mono text-xs text-foreground">DARK / GRAPHITE</p>
                </div>
                <div className="rounded-xl border border-border bg-secondary/40 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                    Destaque
                  </p>
                  <p className="mt-2 font-mono text-xs text-foreground">RED / CONTROLLED</p>
                </div>
                <div className="rounded-xl border border-border bg-secondary/40 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                    Títulos
                  </p>
                  <p className="mt-2 font-mono text-xs text-foreground">SPACE GROTESK</p>
                </div>
                <div className="rounded-xl border border-border bg-secondary/40 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                    Corpo
                  </p>
                  <p className="mt-2 font-mono text-xs text-foreground">INTER</p>
                </div>
              </div>
            </section>
          )}
        </div>

        <aside className="space-y-6">
          <section className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center gap-3">
              <Monitor className="size-5 text-primary" />
              <h2 className="font-display text-lg font-semibold text-foreground">Aplicativo</h2>
            </div>
            <dl className="mt-6 space-y-4">
              <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
                <dt className="text-sm text-muted-foreground">Nome</dt>
                <dd className="font-display text-sm font-medium text-foreground">Freak FIX</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
                <dt className="text-sm text-muted-foreground">Plataforma</dt>
                <dd className="font-mono text-xs text-foreground">Windows</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
                <dt className="text-sm text-muted-foreground">Idioma</dt>
                <dd className="font-mono text-xs text-foreground">PT-BR</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-sm text-muted-foreground">Tema</dt>
                <dd className="font-mono text-xs text-foreground">Escuro</dd>
              </div>
            </dl>
          </section>

          <section className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center gap-3">
              <KeyRound className="size-5 text-primary" />
              <h2 className="font-display text-lg font-semibold text-foreground">Licença</h2>
            </div>
            <div className="mt-5">
              <StatusBadge tone={getLicenseTone(licenseState)}>
                {licenseStateLabels[licenseState]}
              </StatusBadge>
            </div>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              Consulte o estado atual ou revise o fluxo de ativação.
            </p>
            <Link
              to="/ativacao"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
            >
              Gerenciar licença <ArrowRight className="size-4" />
            </Link>
          </section>
        </aside>
      </div>
    </AppShell>
  );
}

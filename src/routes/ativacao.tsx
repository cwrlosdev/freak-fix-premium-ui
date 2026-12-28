import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleAlert,
  Clock3,
  KeyRound,
  LoaderCircle,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";

import { AppShell } from "@/components/freak-fix/app-shell";
import {
  licenseStateLabels,
  useFreakFix,
  type LicenseState,
} from "@/components/freak-fix/prototype-context";
import { StatusBadge, type StatusTone } from "@/components/freak-fix/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/ativacao")({
  head: () => ({
    meta: [
      { title: "Ativação — Freak FIX" },
      {
        name: "description",
        content: "Tela de ativação e estados de validação da licença do Freak FIX.",
      },
      { property: "og:title", content: "Ativação — Freak FIX" },
      {
        property: "og:description",
        content: "Ativação de licença com estados de validação, erro e expiração.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ActivationPage,
});

const stateOptions: { value: LicenseState; label: string }[] = [
  { value: "idle", label: "Inicial" },
  { value: "validating", label: "Validando" },
  { value: "invalid", label: "Inválida" },
  { value: "expired", label: "Expirada" },
  { value: "active", label: "Ativa" },
];

const stateContent: Record<LicenseState, { title: string; description: string }> = {
  idle: {
    title: "Ative seu Freak FIX",
    description: "Informe a chave recebida com sua licença para visualizar o fluxo de ativação.",
  },
  validating: {
    title: "Validando sua licença",
    description: "Aguarde enquanto os dados informados são verificados.",
  },
  invalid: {
    title: "Não foi possível ativar",
    description: "A chave informada não é válida. Confira os caracteres e tente novamente.",
  },
  expired: {
    title: "Sua licença expirou",
    description: "Esta licença não está mais ativa. Insira uma nova chave para continuar.",
  },
  active: {
    title: "Licença ativada",
    description: "O Freak FIX está pronto para uso neste dispositivo.",
  },
};

function getTone(state: LicenseState): StatusTone {
  if (state === "active") return "success";
  if (state === "invalid" || state === "expired") return "danger";
  if (state === "validating") return "accent";
  return "neutral";
}

function ActivationPage() {
  const { licenseState, setLicenseState } = useFreakFix();
  const [licenseKey, setLicenseKey] = useState("");
  const content = stateContent[licenseState];
  const isFormState =
    licenseState === "idle" || licenseState === "invalid" || licenseState === "expired";

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLicenseState("validating");
  }

  return (
    <AppShell
      eyebrow="Freak FIX / Licenciamento"
      title="Ativação"
      description="Ative sua licença do Freak FIX e revise os estados de validação da interface."
      headerAction={
        <StatusBadge tone={getTone(licenseState)}>{licenseStateLabels[licenseState]}</StatusBadge>
      }
    >
      <section
        className="mb-6 rounded-2xl border border-primary/15 bg-primary/5 p-4 sm:p-5"
        aria-label="Prévia de estados"
      >
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-primary">
              Prévia de estados
            </p>
            <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
              Selecione um estado para revisar a interface. Nenhuma validação real é executada.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {stateOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={licenseState === option.value}
                onClick={() => setLicenseState(option.value)}
                className={cn(
                  "rounded-lg border px-3 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.08em] transition-colors",
                  licenseState === option.value
                    ? "border-primary/40 bg-primary text-primary-foreground"
                    : "border-border bg-secondary/50 text-muted-foreground hover:border-primary/25 hover:text-foreground",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div
              className={cn(
                "flex size-12 shrink-0 items-center justify-center rounded-xl border",
                licenseState === "invalid" || licenseState === "expired"
                  ? "border-destructive/25 bg-destructive/10 text-destructive"
                  : "border-primary/20 bg-primary/10 text-primary",
              )}
            >
              {licenseState === "validating" ? (
                <LoaderCircle className="size-5 animate-spin" />
              ) : licenseState === "active" ? (
                <ShieldCheck className="size-5" />
              ) : licenseState === "expired" ? (
                <Clock3 className="size-5" />
              ) : licenseState === "invalid" ? (
                <CircleAlert className="size-5" />
              ) : (
                <KeyRound className="size-5" />
              )}
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-foreground">
                {content.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{content.description}</p>
            </div>
          </div>

          {licenseState === "validating" && (
            <div
              className="mt-8 rounded-xl border border-border bg-secondary/40 p-5"
              role="status"
              aria-live="polite"
            >
              <div className="flex items-center gap-3">
                <LoaderCircle className="size-4 animate-spin text-primary" />
                <p className="text-sm font-medium text-foreground">
                  Verificando os dados da licença
                </p>
              </div>
              <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full w-1/3 rounded-full bg-primary animate-validation" />
              </div>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                Não feche esta janela
              </p>
              <Button
                type="button"
                variant="outline"
                className="mt-5"
                onClick={() => setLicenseState("idle")}
              >
                <ArrowLeft className="size-4" /> Cancelar validação
              </Button>
            </div>
          )}

          {licenseState === "active" && (
            <div className="mt-8" role="status" aria-live="polite">
              <div className="rounded-xl border border-foreground/15 bg-secondary/40 p-5">
                <div className="flex items-center gap-3">
                  <span className="flex size-8 items-center justify-center rounded-full bg-foreground text-background">
                    <Check className="size-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Licença válida</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Status pronto para o aplicativo Windows.
                    </p>
                  </div>
                </div>
              </div>
              <Link
                to="/"
                className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Ir para o dashboard <ArrowRight className="size-4" />
              </Link>
            </div>
          )}

          {isFormState && (
            <form className="mt-8" onSubmit={handleSubmit}>
              {(licenseState === "invalid" || licenseState === "expired") && (
                <div
                  className="mb-5 flex gap-3 rounded-xl border border-destructive/25 bg-destructive/10 p-4"
                  role="alert"
                >
                  <CircleAlert className="mt-0.5 size-4 shrink-0 text-destructive" />
                  <p className="text-sm leading-6 text-foreground">
                    {licenseState === "invalid"
                      ? "Licença inválida. Verifique se a chave foi digitada corretamente."
                      : "Licença expirada. Use uma chave válida para reativar o acesso."}
                  </p>
                </div>
              )}

              <label htmlFor="license-key" className="text-sm font-medium text-foreground">
                Chave de licença
              </label>
              <Input
                id="license-key"
                value={licenseKey}
                onChange={(event) => setLicenseKey(event.target.value.toUpperCase())}
                placeholder="FREAK-XXXX-XXXX-XXXX"
                autoComplete="off"
                spellCheck={false}
                className="mt-2.5 h-12 border-input bg-secondary/40 font-mono text-sm tracking-[0.08em] placeholder:font-mono placeholder:text-muted-foreground/70"
              />
              <p className="mt-2.5 text-xs leading-5 text-muted-foreground">
                Use a chave fornecida com sua licença. Esta prévia não armazena os dados informados.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button
                  type="submit"
                  size="lg"
                  disabled={!licenseKey.trim()}
                  className="h-11 rounded-lg px-5 font-semibold"
                >
                  <KeyRound className="size-4" />
                  {licenseState === "expired" ? "Validar nova licença" : "Validar licença"}
                  <ArrowRight className="size-4" />
                </Button>
                {licenseKey && (
                  <Button
                    type="button"
                    variant="ghost"
                    className="h-11 text-muted-foreground"
                    onClick={() => setLicenseKey("")}
                  >
                    <RotateCcw className="size-4" /> Limpar chave
                  </Button>
                )}
              </div>
            </form>
          )}
        </section>

        <aside className="space-y-6">
          <section className="rounded-2xl border border-border bg-card p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">Resumo</p>
            <h2 className="mt-2 font-display text-lg font-semibold text-foreground">
              Dados da licença
            </h2>
            <dl className="mt-6 space-y-4">
              <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
                <dt className="text-sm text-muted-foreground">Produto</dt>
                <dd className="font-display text-sm font-medium text-foreground">Freak FIX</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
                <dt className="text-sm text-muted-foreground">Plataforma</dt>
                <dd className="font-mono text-xs text-foreground">Windows</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
                <dt className="text-sm text-muted-foreground">Status</dt>
                <dd>
                  <StatusBadge tone={getTone(licenseState)}>
                    {licenseStateLabels[licenseState]}
                  </StatusBadge>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-sm text-muted-foreground">Chave</dt>
                <dd className="font-mono text-xs text-foreground">
                  {licenseKey ? "•••• •••• ••••" : "Não informada"}
                </dd>
              </div>
            </dl>
          </section>

          <section className="rounded-2xl border border-border bg-secondary/30 p-6">
            <ShieldCheck className="size-5 text-primary" />
            <h2 className="mt-4 font-display text-base font-semibold text-foreground">
              Prévia segura
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Esta tela é uma referência visual. Não há autenticação, conexão externa ou
              armazenamento de licença.
            </p>
          </section>
        </aside>
      </div>
    </AppShell>
  );
}

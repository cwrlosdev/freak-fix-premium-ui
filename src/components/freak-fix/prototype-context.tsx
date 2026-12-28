import { createContext, useContext, useState, type ReactNode } from "react";

export type LicenseState = "idle" | "validating" | "invalid" | "expired" | "active";

export const licenseStateLabels: Record<LicenseState, string> = {
  idle: "Não ativada",
  validating: "Validando",
  invalid: "Inválida",
  expired: "Expirada",
  active: "Ativa",
};

interface FreakFixContextValue {
  licenseState: LicenseState;
  setLicenseState: (state: LicenseState) => void;
  animationsEnabled: boolean;
  setAnimationsEnabled: (enabled: boolean) => void;
  showTechnicalDetails: boolean;
  setShowTechnicalDetails: (show: boolean) => void;
  resetPreferences: () => void;
}

const FreakFixContext = createContext<FreakFixContextValue | null>(null);

export function FreakFixProvider({ children }: { children: ReactNode }) {
  const [licenseState, setLicenseState] = useState<LicenseState>("idle");
  const [animationsEnabled, setAnimationsEnabled] = useState(true);
  const [showTechnicalDetails, setShowTechnicalDetails] = useState(false);

  function resetPreferences() {
    setAnimationsEnabled(true);
    setShowTechnicalDetails(false);
  }

  return (
    <FreakFixContext.Provider
      value={{
        licenseState,
        setLicenseState,
        animationsEnabled,
        setAnimationsEnabled,
        showTechnicalDetails,
        setShowTechnicalDetails,
        resetPreferences,
      }}
    >
      {children}
    </FreakFixContext.Provider>
  );
}

export function useFreakFix() {
  const context = useContext(FreakFixContext);

  if (!context) {
    throw new Error("useFreakFix deve ser usado dentro de FreakFixProvider.");
  }

  return context;
}

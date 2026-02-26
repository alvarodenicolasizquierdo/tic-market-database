import { createContext, useContext, useState, type ReactNode } from "react";

interface PresentationContextValue {
  isPresenting: boolean;
  startPresentation: () => void;
  stopPresentation: () => void;
  togglePresentation: () => void;
}

const PresentationContext = createContext<PresentationContextValue | undefined>(undefined);

export function PresentationProvider({ children }: { children: ReactNode }) {
  const [isPresenting, setIsPresenting] = useState(false);

  const startPresentation = () => setIsPresenting(true);
  const stopPresentation = () => setIsPresenting(false);
  const togglePresentation = () => setIsPresenting((p) => !p);

  return (
    <PresentationContext.Provider
      value={{ isPresenting, startPresentation, stopPresentation, togglePresentation }}
    >
      {children}
    </PresentationContext.Provider>
  );
}

export function usePresentation() {
  const ctx = useContext(PresentationContext);
  if (!ctx) throw new Error("usePresentation must be used within PresentationProvider");
  return ctx;
}

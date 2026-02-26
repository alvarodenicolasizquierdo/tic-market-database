import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { useLocation } from "wouter";

interface DemoModeContextValue {
  isDemoMode: boolean;
  toggleDemoMode: () => void;
  resetDemo: () => void;
}

const DemoModeContext = createContext<DemoModeContextValue | undefined>(undefined);

const DEMO_KEY = "carlos_demo_mode";

const BLOCKED_ROUTES = ["/settings", "/feedback"];

export function DemoModeProvider({ children }: { children: ReactNode }) {
  const [isDemoMode, setIsDemoMode] = useState(() => {
    try {
      return sessionStorage.getItem(DEMO_KEY) === "true";
    } catch {
      return false;
    }
  });

  const [location, setLocation] = useLocation();

  // Persist to sessionStorage
  useEffect(() => {
    try {
      sessionStorage.setItem(DEMO_KEY, String(isDemoMode));
    } catch { /* ignore */ }
  }, [isDemoMode]);

  // Block routes in demo mode
  useEffect(() => {
    if (isDemoMode && BLOCKED_ROUTES.some((r) => location.startsWith(r))) {
      setLocation("/");
    }
  }, [isDemoMode, location, setLocation]);

  // Block keyboard shortcuts in demo mode
  useEffect(() => {
    if (!isDemoMode) return;
    const handler = (e: KeyboardEvent) => {
      if (
        (e.ctrlKey || e.metaKey) &&
        e.shiftKey &&
        ["d", "i", "a"].includes(e.key.toLowerCase())
      ) {
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isDemoMode]);

  const toggleDemoMode = useCallback(() => setIsDemoMode((p) => !p), []);

  const resetDemo = useCallback(() => {
    setIsDemoMode(false);
    setLocation("/");
  }, [setLocation]);

  return (
    <DemoModeContext.Provider value={{ isDemoMode, toggleDemoMode, resetDemo }}>
      {children}
    </DemoModeContext.Provider>
  );
}

export function useDemoMode() {
  const ctx = useContext(DemoModeContext);
  if (!ctx) throw new Error("useDemoMode must be used within DemoModeProvider");
  return ctx;
}

import {
  LayoutDashboard,
  FlaskConical,
  Leaf,
  Brain,
  Gauge,
} from "lucide-react";

/* ── App definitions ─────────────────────────────────────── */

export const APPS = [
  {
    id: "hub",
    name: "CARLOS Hub",
    tagline: "Command Center for the entire CARLOS suite",
    icon: LayoutDashboard,
    color: "#F47920",
    url: "https://carloshub-launchpad.lovable.app",
    screens: 15,
  },
  {
    id: "blue",
    name: "CARLOS BLUE",
    tagline: "Sustainability & bluesign® compliance",
    icon: Leaf,
    color: "#3B82F6",
    url: "https://tht-bs-carlos.lovable.app",
    screens: 25,
  },
  {
    id: "portal",
    name: "CARLOS Portal",
    tagline: "Core TIC operations & supplier management",
    icon: FlaskConical,
    color: "#22C55E",
    url: "https://tht-carlos.lovable.app",
    screens: 30,
  },
  {
    id: "ai",
    name: "CARLOS AI",
    tagline: "AI-powered reasoning & analytics",
    icon: Brain,
    color: "#8B5CF6",
    url: "https://tht-ai-carlos.lovable.app",
    screens: 15,
  },
  {
    id: "smart",
    name: "THT SMART",
    tagline: "Advanced reporting & intelligence",
    icon: Gauge,
    color: "#EC4899",
    url: "https://tht-smart-adv.lovable.app",
    screens: 10,
  },
] as const;

export type AppId = (typeof APPS)[number]["id"];

export const APP_URLS: Record<AppId, string> = Object.fromEntries(
  APPS.map((a) => [a.id, a.url])
) as Record<AppId, string>;

/* ── Hero stats ──────────────────────────────────────────── */

export const HERO_STATS = [
  { label: "Apps", value: APPS.length },
  { label: "Screens", value: APPS.reduce((s, a) => s + a.screens, 0) },
  { label: "ML Features", value: 847 },
  { label: "Demo Moments", value: 10 },
] as const;

/* ── Wow moments ─────────────────────────────────────────── */

export const WOW_MOMENTS = [
  "AI Explainability — Problem → evidence → consequence → fix, with confidence ranges",
  "Downstream Impact Cascade — Test failure traced through collection → shipment → retail launch",
  "Multi-Framework DPP Assertions — bluesign + OEKO-TEX + ZDHC validated in one view",
  "Care Labelling AI — Generates care labels from test results in seconds",
  "Predictive Quality Analytics — Forecast defects before they happen",
  "Risk Assessment Map — Heat-mapped factory risk with confidence intervals",
  "Sustainability Radar — AI-benchmarked ESG metrics vs. industry targets",
  "Guided Inspection Flows — Drag-and-drop defect workflows with photo evidence",
  "Feature Comparison Matrix — 14/16 score against Inspectorio, TradeBeyond, QIMA",
  "Command Palette — ⌘K instant navigation across the entire suite",
] as const;

/* ── Settings keys ───────────────────────────────────────── */

export const STORAGE_KEYS = {
  presenterName: "carlos_presenter_name",
  presenterTitle: "carlos_presenter_title",
  demoMode: "carlos_demo_mode",
} as const;

/* ── Domain allowlist ────────────────────────────────────── */

export const ALLOWED_DOMAINS = [".lovable.app", ".lovable.dev", ".anlakstudio.com"] as const;

/* ── Helpers ─────────────────────────────────────────────── */

export function getAppUrl(appId: AppId): string {
  return APP_URLS[appId] ?? "#";
}

export function getPresenterName(): string {
  try {
    return localStorage.getItem(STORAGE_KEYS.presenterName) || "Álvaro";
  } catch {
    return "Álvaro";
  }
}

export function getAppName(appId: AppId): string {
  return APPS.find((a) => a.id === appId)?.name ?? "CARLOS";
}

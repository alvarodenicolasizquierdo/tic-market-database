# Repository Comparison Report

## Repositories Compared
- **carloshub-launchpad** (https://github.com/alvarodenicolasizquierdo/carl-hub-8-feb.git)
- **carl-portal-star** (https://github.com/alvarodenicolasizquierdo/remix-of-carlos-hub.git)

## Repository Overview

| Attribute | carloshub-launchpad | carl-portal-star |
|---|---|---|
| Created | February 24, 2026 | February 25, 2026 |
| Commits | 23 | 3 |
| Language | TypeScript 98.3% | TypeScript 99.4% |
| Branding | "CARLOS Hub" | "CARLOS BLUE" |
| Pages | 11 | 38 |
| Component groups | 5 | 21 |

## What Each Repo Is

### carloshub-launchpad — The Meta-Hub
- A **hub/dashboard application** for navigating the CARLOS platform suite
- Focused on **competitive intelligence** (TIC company data, market intelligence, digital shift)
- Contains **presentation/demo tools** (PresentationContext, PresenterToolkit, 10 demo moments)
- Has **backend integration** (Supabase client, Notion proxy edge function)
- Includes **static collateral** (Word docs, chart images)
- Smaller but more mature codebase (23 commits)

### carl-portal-star — The Operations Platform
- A **full-featured TIC operations platform** (the actual product portal)
- Covers **supply chain management**: suppliers, inspections, products, styles, TRFs, testing levels
- Has **sustainability/compliance features**: claims, radar, assertions, bluesign, DPP export
- Includes **AI capabilities**: AI assistant, AI reasoning panel, AI test plan suggestions
- Rich **reporting**: 8 report components, analytics, risk dashboards
- Larger but less mature codebase (only 3 commits)

## Key Structural Differences

### Files only in carloshub-launchpad
- `.env` (Supabase credentials), `supabase/` directory, `tmp/` (zip files)
- `public/charts/` (3 PNG chart images), `public/collateral/` (Word docs, markdown reports)
- `src/integrations/` (Supabase client), `src/services/` (Notion feedback)

### Files only in carl-portal-star
- `src/docs/` (exporters, registry, types)
- `src/types/` (6 type definition files: ai-context, inspection, styles, supplier, sustainability)
- 12 data files (mock inspections, suppliers, reports, sustainability, help knowledge base, etc.)
- 16 extra component directories (ai, bluesign, compliance, inspection, suppliers, sustainability, tour, etc.)

### Shared but Different

| File | carloshub-launchpad | carl-portal-star |
|---|---|---|
| `index.html` | Title: "CARLOS Hub", dark mode default | Title: "CARLOS BLUE" |
| `tailwind.config.ts` | Orange "tht" branding | Navy/teal with AI-themed colors |
| `src/index.css` | Orange primary, glassmorphism | Navy primary, enterprise component styles |
| `src/App.tsx` | ~11 routes, PresentationContext | ~40+ routes, UserProvider, DraftsProvider |
| `src/pages/Index.tsx` | Rich dashboard with greeting, stats, AI card | Minimal "Welcome to CARLOS BLUE" landing |
| `package.json` | Uses zustand, framer-motion v12 | Uses @dnd-kit (drag-and-drop), framer-motion v11 |

## Detailed Component Comparison

### src/pages/
- **carloshub-launchpad (11 pages)**: Apps, Collateral, Compare, Demo, DigitalShift, FeedbackHub, Index, MarketIntelligence, NotFound, SettingsPage, WhatsNew
- **carl-portal-star (38 pages)**: AIAssistant, AnalyticsLegacy, CareLabelling, Components, DPPExport, Dashboard, Documentation, FeatureSpec, GSW, HelpAdmin, HelpSupport, Index, Insight, InspectionCreate, InspectionDetail, Inspections, InspectionsEnhanced, KnowledgeHub, Lab, NotFound, ProductDetail, Products, SelfApprovalLevels, Settings, StyleDetail, Styles, SupplierCreate, SupplierDetail, SupplierInbox, Suppliers, SuppliersEnhanced, SupportCenter, SustainabilityAssertions, SustainabilityClaims, SustainabilityRadar, TRFDetail, TRFs, TestingLevels

### src/components/
- **carloshub-launchpad (5 groups)**: compare/, dashboard/ (4), feedback/ (3), layout/ (9), ui/ (48)
- **carl-portal-star (21 groups)**: ai/ (6), bluesign/ (8), compliance/ (8), dashboard/ (12), documentation/ (6), help/ (5), help-support/ (7), home/ (1), inspection/ (12), inspections/ (7), layout/ (4), navigation/ (2), products/ (2), reports/ (8), suppliers/ (9), support/ (1), sustainability/ (19), tour/ (4), trf/ (4), ui/ (51), validation/ (1)

### src/hooks/
- **carloshub-launchpad (5 hooks)**: use-app-status, use-count-up, use-mobile, use-toast, useFeedbackHub
- **carl-portal-star (7 hooks)**: use-mobile, use-toast, useAIContext, useDemoKeyboardBlock, useInspectionDragDrop, useSwipeGesture, useWidgetConfig

### src/data/
- **carloshub-launchpad (1 file)**: ticCompanies.ts
- **carl-portal-star (12 files)**: bluesignDemoData, canonicalFeatureSpec, guidedResolutions, helpData, helpKnowledgeBase, inspectionDetailData, mockData, mockInspections, mockReports, mockSuppliers, stylesData, sustainabilityData

## Relationship

These are **two different applications** within the same CARLOS/SGS TIC platform ecosystem, both built from the same Lovable template. They share the base tech stack (Vite + React + TypeScript + shadcn/ui + Tailwind) and a few common utilities (use-mobile, use-toast, DemoModeToggle, NavLink), but serve fundamentally different purposes:

- **carloshub-launchpad** is the **meta-hub** that links to and showcases the platform suite
- **carl-portal-star** is an actual **product portal** (the "BLUE" variant focused on sustainability and compliance operations)

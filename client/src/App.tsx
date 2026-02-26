import { lazy, Suspense, useEffect } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { PresentationProvider } from "./contexts/PresentationContext";
import { DemoModeProvider } from "./contexts/DemoModeContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import { MainLayout } from "./components/layout/MainLayout";
import { FeedbackFAB } from "./components/feedback/FeedbackFAB";
import { initClarityTracking } from "./utils/clarityTracking";

/* Lazy-loaded pages */
const Index = lazy(() => import("./pages/Index"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Companies = lazy(() => import("./pages/Companies"));
const CompanyDetail = lazy(() => import("./pages/CompanyDetail"));
const Analysis = lazy(() => import("./pages/Analysis"));
const Report = lazy(() => import("./pages/Report"));
const Demo = lazy(() => import("./pages/Demo"));
const Apps = lazy(() => import("./pages/Apps"));
const Compare = lazy(() => import("./pages/Compare"));
const Collateral = lazy(() => import("./pages/Collateral"));
const SettingsPage = lazy(() => import("./pages/SettingsPage"));
const FeedbackHub = lazy(() => import("./pages/FeedbackHub"));
const DigitalShift = lazy(() => import("./pages/DigitalShift"));
const WhatsNew = lazy(() => import("./pages/WhatsNew"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
    </div>
  );
}

function Router() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Switch>
        <Route path="/" component={Index} />
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/demo" component={Demo} />
        <Route path="/apps" component={Apps} />
        <Route path="/compare" component={Compare} />
        <Route path="/collateral" component={Collateral} />
        <Route path="/settings" component={SettingsPage} />
        <Route path="/feedback" component={FeedbackHub} />
        <Route path="/digital-shift" component={DigitalShift} />
        <Route path="/whats-new" component={WhatsNew} />
        <Route path="/companies" component={Companies} />
        <Route path="/company/:id" component={CompanyDetail} />
        <Route path="/analysis" component={Analysis} />
        <Route path="/report" component={Report} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  useEffect(() => {
    initClarityTracking();
  }, []);

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider defaultTheme="dark">
          <TooltipProvider>
            <PresentationProvider>
              <DemoModeProvider>
                <Toaster />
                <MainLayout>
                  <Router />
                </MainLayout>
                <FeedbackFAB />
              </DemoModeProvider>
            </PresentationProvider>
          </TooltipProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;

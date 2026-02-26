import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  Home,
  Play,
  LayoutGrid,
  GitCompareArrows,
  FileText,
  TrendingUp,
  Building2,
  BarChart3,
  BookOpen,
  Lightbulb,
  Sparkles,
  Settings,
  ChevronLeft,
  ChevronRight,
  Presentation,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { DemoModeToggle } from "@/components/DemoModeToggle";
import { InternalOnly } from "@/components/InternalOnly";
import { usePresentation } from "@/contexts/PresentationContext";
import sgsLogo from "@/assets/sgs-logo-primary.png";

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  internal?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", icon: Home },
  { label: "Guided Demo", href: "/demo", icon: Play },
  { label: "Apps", href: "/apps", icon: LayoutGrid },
  { label: "Compare", href: "/compare", icon: GitCompareArrows },
  { label: "Market Intel", href: "/dashboard", icon: BarChart3 },
  { label: "Companies", href: "/companies", icon: Building2 },
  { label: "Analysis", href: "/analysis", icon: TrendingUp },
  { label: "Report", href: "/report", icon: BookOpen },
  { label: "Digital Shift", href: "/digital-shift", icon: Sparkles },
  { label: "What's New", href: "/whats-new", icon: Lightbulb },
  { label: "Feedback", href: "/feedback", icon: Lightbulb, internal: true },
  { label: "Collateral", href: "/collateral", icon: FileText },
];

export function AppSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [location] = useLocation();
  const { togglePresentation } = usePresentation();

  return (
    <aside
      className={`${
        collapsed ? "w-16" : "w-64"
      } bg-sidebar border-r border-sidebar-border flex flex-col transition-all duration-200 shrink-0`}
    >
      {/* Logo */}
      <div className="p-4 border-b border-sidebar-border flex items-center gap-3">
        <img src={sgsLogo} alt="SGS" className="h-8 w-auto" />
        {!collapsed && (
          <div>
            <h1 className="font-display text-sm font-bold text-sidebar-foreground">CARLOS Hub</h1>
            <p className="text-[10px] text-muted-foreground">T Hub — Internal</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 p-2 space-y-0.5 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
          const Icon = item.icon;

          const link = (
            <Link key={item.href} href={item.href}>
              <div
                className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                  isActive
                    ? "bg-sidebar-accent text-primary font-semibold"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                } ${collapsed ? "justify-center" : ""}`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </div>
            </Link>
          );

          if (item.internal) {
            return <InternalOnly key={item.href}>{link}</InternalOnly>;
          }
          return link;
        })}
      </nav>

      {/* Bottom controls */}
      <div className="border-t border-sidebar-border p-3 space-y-3">
        {!collapsed && (
          <>
            <InternalOnly>
              <DemoModeToggle />
            </InternalOnly>

            <InternalOnly>
              <Button
                variant="outline"
                size="sm"
                className="w-full gap-2 text-xs"
                onClick={togglePresentation}
              >
                <Presentation className="h-3 w-3" />
                Present
              </Button>
            </InternalOnly>

            <Link href="/settings">
              <div className="flex items-center gap-2 px-3 py-2 rounded-md text-xs text-muted-foreground hover:text-foreground hover:bg-sidebar-accent/50 transition-colors">
                <Settings className="h-3.5 w-3.5" />
                Settings
              </div>
            </Link>
          </>
        )}

        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          className="w-full text-muted-foreground"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>
    </aside>
  );
}

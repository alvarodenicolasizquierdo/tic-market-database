import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  ChevronRight,
  ExternalLink,
  Play,
  Sparkles,
  BarChart3,
  GitCompareArrows,
  ArrowDown,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { APPS, HERO_STATS, WOW_MOMENTS, getPresenterName } from "@/config/constants";
import { useCountUp } from "@/hooks/use-count-up";
import { InternalOnly } from "@/components/InternalOnly";
import { trackAppExit } from "@/utils/clarityTracking";

/* ── Animated stat card ─────────────────── */

function StatCard({ label, value, delay }: { label: string; value: number; delay: number }) {
  const count = useCountUp(value, 1200);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
    >
      <Card className="card-hover text-center">
        <CardContent className="py-6">
          <p className="font-display text-3xl font-bold text-primary">{count.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">{label}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

/* ── Page ────────────────────────────────── */

export default function IndexPage() {
  const [expandedMoment, setExpandedMoment] = useState<number | null>(null);

  return (
    <div className="min-h-screen">
      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden bg-sgs-dark py-20 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-4xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-primary/15 text-primary border-primary/30">
              Internal Demo Platform
            </Badge>
            <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-primary-foreground">
              Welcome to <span className="text-primary">CARLOS</span> Hub
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Compliance & Assurance Retail Lifecycle Operating System —{" "}
              <span className="text-foreground font-medium">
                {APPS.length} apps, 95+ screens, 847 ML features
              </span>{" "}
              for the TIC industry.
            </p>
          </motion.div>

          {/* Hero stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {HERO_STATS.map((stat, i) => (
              <StatCard key={stat.label} {...stat} delay={0.3 + i * 0.1} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-10"
          >
            <ArrowDown className="mx-auto h-5 w-5 text-muted-foreground animate-bounce-down" />
          </motion.div>
        </div>
      </section>

      {/* ─── APPS GRID ─── */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="font-display text-2xl font-bold">The CARLOS Suite</h2>
          <p className="text-sm text-muted-foreground mt-2">
            {APPS.length} integrated applications working together
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {APPS.map((app, i) => {
            const Icon = app.icon;
            return (
              <motion.div
                key={app.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
              >
                <a
                  href={app.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackAppExit(app.id, app.name)}
                >
                  <Card className="card-hover h-full group">
                    <CardContent className="p-5 flex items-start gap-4">
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                        style={{ backgroundColor: `${app.color}20` }}
                      >
                        <Icon className="h-5 w-5" style={{ color: app.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="font-display text-sm font-semibold">{app.name}</h3>
                          <ExternalLink className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">{app.tagline}</p>
                        <p className="text-[10px] text-muted-foreground/60 mt-1">
                          {app.screens} screens
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </a>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ─── TOP 10 WOW MOMENTS ─── */}
      <section className="bg-sgs-dark py-16">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center mb-10">
            <h2 className="font-display text-2xl font-bold text-primary-foreground">
              Top 10 <span className="text-primary">Wow Moments</span>
            </h2>
            <p className="text-sm text-muted-foreground mt-2">
              The features that make clients go quiet in the room
            </p>
          </div>

          <div className="space-y-2">
            {WOW_MOMENTS.map((moment, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
              >
                <button
                  onClick={() => setExpandedMoment(expandedMoment === i ? null : i)}
                  className="w-full flex items-start gap-3 p-3 rounded-lg text-left hover:bg-white/5 transition-colors"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary text-xs font-bold">
                    {i + 1}
                  </span>
                  <span className="text-sm text-foreground/90 leading-relaxed">{moment}</span>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── QUICK ACTIONS ─── */}
      <section className="mx-auto max-w-4xl px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="font-display text-2xl font-bold">Quick Actions</h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Link href="/demo">
            <Card className="card-hover group">
              <CardContent className="p-5 text-center">
                <Play className="h-6 w-6 text-primary mx-auto mb-2" />
                <h3 className="font-display text-sm font-semibold">Start Demo</h3>
                <p className="text-xs text-muted-foreground mt-1">Guided walkthrough</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/compare">
            <Card className="card-hover group">
              <CardContent className="p-5 text-center">
                <GitCompareArrows className="h-6 w-6 text-accent-blue mx-auto mb-2" />
                <h3 className="font-display text-sm font-semibold">Compare</h3>
                <p className="text-xs text-muted-foreground mt-1">Feature matrix vs. competitors</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/dashboard">
            <Card className="card-hover group">
              <CardContent className="p-5 text-center">
                <BarChart3 className="h-6 w-6 text-accent-green mx-auto mb-2" />
                <h3 className="font-display text-sm font-semibold">Market Intel</h3>
                <p className="text-xs text-muted-foreground mt-1">Competitive landscape</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </section>

      {/* ─── PRESENTER FRAMING (internal only) ─── */}
      <InternalOnly>
        <section className="border-t border-border bg-card/50 py-12">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <Badge variant="outline" className="mb-3">Internal Only</Badge>
            <h3 className="font-display text-lg font-semibold mb-2">
              Presenter Framing
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              <strong>{getPresenterName()}</strong>, when presenting to clients remember: lead with
              the problem the client has, show the feature that solves it, then end with the
              competitive advantage. Use the Demo page for structured talk tracks.
            </p>
            <div className="flex items-center justify-center gap-4 mt-6">
              <Link href="/demo">
                <Button size="sm" className="gap-2">
                  <Play className="h-3 w-3" />
                  Start Guided Demo
                </Button>
              </Link>
              <Link href="/settings">
                <Button variant="outline" size="sm">
                  Customise Presenter Name
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </InternalOnly>
    </div>
  );
}

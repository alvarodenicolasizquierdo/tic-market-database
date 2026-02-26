import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Play,
  Users,
  Building2,
  Leaf,
  Brain,
  ChevronDown,
  ChevronUp,
  ExternalLink,
} from "lucide-react";
import { APPS } from "@/config/constants";
import { trackAppExit } from "@/utils/clarityTracking";

interface Act {
  title: string;
  audience: string;
  talkTrack: string;
  appId: string;
  duration: string;
}

const ACTS: Act[] = [
  {
    title: "The Big Picture — CARLOS Hub Tour",
    audience: "All audiences",
    talkTrack: "Start here. Show the hub, the suite of 5 apps, the 95+ screens, and the market context. This sets the stage — you're not showing a point solution, you're showing a platform.",
    appId: "hub",
    duration: "3 min",
  },
  {
    title: "AI Explainability Deep-Dive",
    audience: "Technical / Product leads",
    talkTrack: "Open CARLOS AI. Walk through a test failure: problem → evidence → consequence → fix, with confidence ranges. Ask: 'Has any competitor shown you this level of transparency?'",
    appId: "ai",
    duration: "5 min",
  },
  {
    title: "Sustainability & DPP",
    audience: "ESG / Compliance teams",
    talkTrack: "Open CARLOS BLUE. Show multi-framework assertions (bluesign + OEKO-TEX + ZDHC in one view). Highlight the 2027 EU DPP readiness. Ask: 'How many frameworks do you currently juggle?'",
    appId: "blue",
    duration: "5 min",
  },
  {
    title: "Supply Chain Operations",
    audience: "Quality / Operations",
    talkTrack: "Open CARLOS Portal. Show the inspection flow with drag-and-drop defects, the supplier inbox, and the risk map. Mention 847 ML features. Close with: 'This replaces 4 separate tools.'",
    appId: "portal",
    duration: "5 min",
  },
  {
    title: "The Competitive Edge",
    audience: "Decision-makers / Procurement",
    talkTrack: "Go to the Compare page. Show the 14/16 feature matrix. Then show the Digital Shift page with market data. Close with: 'While legacy players grow at 3-5%, the market is moving at 18%.'",
    appId: "hub",
    duration: "3 min",
  },
];

const AUDIENCE_TAGS = [
  { label: "All", icon: Users },
  { label: "Technical", icon: Brain },
  { label: "ESG", icon: Leaf },
  { label: "Operations", icon: Building2 },
];

export default function DemoPage() {
  const [expandedAct, setExpandedAct] = useState<number | null>(0);
  const [activeAudience, setActiveAudience] = useState("All");

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-sgs-dark py-16 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-3xl px-6">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/15">
              <Play className="h-7 w-7 text-primary" />
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-primary-foreground">
              Guided Demo
            </h1>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Structured talk tracks for every audience. Pick your path and follow the acts.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-6 py-12">
        {/* Audience filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {AUDIENCE_TAGS.map((tag) => {
            const Icon = tag.icon;
            return (
              <Button
                key={tag.label}
                variant={activeAudience === tag.label ? "default" : "outline"}
                size="sm"
                className="gap-2 text-xs"
                onClick={() => setActiveAudience(tag.label)}
              >
                <Icon className="h-3 w-3" />
                {tag.label}
              </Button>
            );
          })}
        </div>

        {/* Acts */}
        <div className="space-y-4">
          {ACTS.map((act, i) => {
            const app = APPS.find((a) => a.id === act.appId);
            const isExpanded = expandedAct === i;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
              >
                <Card className={isExpanded ? "border-primary/30" : ""}>
                  <CardContent className="p-0">
                    <button
                      className="w-full flex items-center gap-4 p-5 text-left"
                      onClick={() => setExpandedAct(isExpanded ? null : i)}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary text-sm font-bold">
                        {i + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-display text-sm font-semibold">{act.title}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-[10px]">{act.audience}</Badge>
                          <span className="text-[10px] text-muted-foreground">{act.duration}</span>
                        </div>
                      </div>
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-muted-foreground" />
                      )}
                    </button>

                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        className="px-5 pb-5 border-t border-border"
                      >
                        <p className="text-sm text-muted-foreground leading-relaxed mt-4">
                          {act.talkTrack}
                        </p>
                        {app && (
                          <a
                            href={app.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => trackAppExit(app.id, app.name)}
                          >
                            <Button size="sm" className="mt-4 gap-2">
                              <ExternalLink className="h-3 w-3" />
                              Open {app.name}
                            </Button>
                          </a>
                        )}
                      </motion.div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

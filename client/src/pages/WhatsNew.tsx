import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sparkles, Wrench, Palette, Bug, Rocket, ChevronRight, Filter } from "lucide-react";

type UpdateCategory = "feature" | "collateral" | "intelligence" | "fix" | "announcement";

interface UpdateEntry {
  id: string;
  date: string;
  title: string;
  description: string;
  category: UpdateCategory;
  highlights?: string[];
  link?: string;
}

const CATEGORY_CONFIG: Record<UpdateCategory, { label: string; dotColor: string }> = {
  feature: { label: "Feature", dotColor: "bg-blue-400" },
  collateral: { label: "Collateral", dotColor: "bg-purple-400" },
  intelligence: { label: "Intelligence", dotColor: "bg-amber-400" },
  fix: { label: "Fix", dotColor: "bg-emerald-400" },
  announcement: { label: "Announcement", dotColor: "bg-primary" },
};

const UPDATES: UpdateEntry[] = [
  { id: "feedback-hub-live", date: "February 12, 2026", title: "Got Questions? Ideas? Requests? There's a Place for That Now", description: "We built you a Feedback & Ideas hub — your direct line to the product team.", category: "announcement", link: "/feedback", highlights: ["Submit ideas, questions, feature requests, or bug reports", "Upvote other people's ideas to help us prioritise", "Responses from the product team appear directly on your submission"] },
  { id: "compare-matrix", date: "February 12, 2026", title: "Side-by-Side Showdown — The Feature Comparison Matrix", description: "A proper feature-by-feature comparison against Inspectorio, TradeBeyond, and QIMA.", category: "intelligence", link: "/compare", highlights: ["16 features scored across 4 platforms — CARLOS leads at 14/16", "Credibility-first: we marked two features as 'in development'"] },
  { id: "know-your-rivals", date: "February 12, 2026", title: "Know Your Rivals — 10 Competitor Profiles", description: "Profiles on 10 key competitors with funding, headcount, and what they're good at.", category: "feature", link: "/companies" },
  { id: "market-report", date: "February 12, 2026", title: "The Market Report You'll Actually Read", description: "Executive summary, key findings, where the money's going.", category: "feature", link: "/report" },
  { id: "whats-new-page", date: "February 12, 2026", title: "This Page!", description: "No more Slack threads to find out what's new. Just pop in here.", category: "feature" },
  { id: "battlecards-v1", date: "February 10, 2026", title: "Battlecards — Your Secret Weapon for Inspectorio, TradeBeyond & QIMA", description: "Three battlecards with quick facts, strengths, weaknesses, and ready-made objection responses.", category: "feature", link: "/compare", highlights: ["Ready-made responses for tricky objections", "Win themes pulled from real competitive intel"] },
  { id: "regulatory-cheatsheet", date: "February 8, 2026", title: "Regulation Cheat Sheet — CSRD, EUDR, DPP & UFLPA", description: "Mapped which CARLOS features tackle which regulations.", category: "feature", link: "/compare" },
  { id: "demo-mode", date: "February 4, 2026", title: "Demo Mode — Hide the Messy Bits", description: "Flip the toggle in the sidebar and internal stuff disappears. Flip it back when the client leaves.", category: "feature" },
  { id: "design-refresh", date: "January 28, 2026", title: "Fresh Look, Same CARLOS", description: "New fonts, cleaner cards, and that unmistakable THT orange.", category: "intelligence" },
  { id: "collateral-hub", date: "January 25, 2026", title: "One Place for All Your Sales Docs", description: "Competitive briefs, one-pagers, and enablement materials — all from one page.", category: "feature", link: "/collateral" },
];

function groupByMonth(entries: UpdateEntry[]) {
  const groups: { month: string; entries: UpdateEntry[] }[] = [];
  for (const entry of entries) {
    const d = new Date(entry.date);
    const key = d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
    const last = groups[groups.length - 1];
    if (last && last.month === key) { last.entries.push(entry); }
    else { groups.push({ month: key, entries: [entry] }); }
  }
  return groups;
}

export default function WhatsNewPage() {
  const [categoryFilter, setCategoryFilter] = useState<string>("All");

  const filtered = categoryFilter === "All" ? UPDATES : UPDATES.filter((u) => u.category === categoryFilter);
  const grouped = groupByMonth(filtered);

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden bg-sgs-dark py-20 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-3xl px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="font-display text-4xl font-bold tracking-tight text-primary-foreground md:text-5xl">What's New</h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-lg mx-auto">Latest features, enhancements, and updates.</p>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-12">
        <div className="flex flex-wrap items-center gap-2 mb-12">
          <Filter className="h-4 w-4 text-muted-foreground mr-1" />
          {["All", ...Object.keys(CATEGORY_CONFIG)].map((cat) => {
            const config = cat !== "All" ? CATEGORY_CONFIG[cat as UpdateCategory] : null;
            const isActive = categoryFilter === cat;
            return (
              <Button key={cat} variant={isActive ? "default" : "ghost"} size="sm" onClick={() => setCategoryFilter(cat)} className={`text-xs gap-2 rounded-full ${isActive ? "" : "text-muted-foreground hover:text-foreground"}`}>
                {config && <span className={`h-2 w-2 rounded-full ${config.dotColor}`} />}
                {config ? config.label : "All"}
              </Button>
            );
          })}
        </div>

        <div className="space-y-0">
          {grouped.map((group, gi) => (
            <div key={group.month}>
              <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm py-3 mb-2">
                <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-primary">{group.month}</h2>
              </div>
              {group.entries.map((entry, i) => {
                const config = CATEGORY_CONFIG[entry.category];
                return (
                  <motion.article key={entry.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: (gi * 3 + i) * 0.04, duration: 0.4 }} className="py-8 border-b border-border/20 last:border-b-0">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-sm text-muted-foreground">{entry.date}</span>
                      <span className="text-muted-foreground/30">·</span>
                      <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <span className={`h-2 w-2 rounded-full ${config.dotColor}`} />{config.label}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-foreground mb-3 leading-tight">{entry.title}</h3>
                    <p className="text-[15px] text-muted-foreground leading-relaxed">{entry.description}</p>
                    {entry.link && (
                      <Link href={entry.link} className="inline-flex items-center gap-1.5 mt-3 text-sm font-medium text-primary hover:text-primary/80 transition-colors">
                        Check it out →
                      </Link>
                    )}
                    {entry.highlights && (
                      <ul className="mt-4 space-y-2">
                        {entry.highlights.map((h, j) => (
                          <li key={j} className="text-sm text-foreground/75 flex items-start gap-2.5">
                            <ChevronRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />{h}
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.article>
                );
              })}
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-border/20 text-center">
          <p className="text-sm text-muted-foreground">You're all caught up! Check back soon for more updates.</p>
        </div>
      </section>
    </div>
  );
}

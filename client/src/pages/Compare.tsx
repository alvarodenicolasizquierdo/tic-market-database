import { useState } from "react";
import { motion } from "framer-motion";
import { GitCompareArrows, Filter } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FEATURES, CATEGORIES, type CategoryId } from "@/components/compare/compareData";
import { CompareValueCell } from "@/components/compare/CompareValueCell";

const PLATFORMS = [
  { key: "carlos" as const, label: "CARLOS", score: 14 },
  { key: "inspectorio" as const, label: "Inspectorio", score: 9 },
  { key: "tradebeyond" as const, label: "TradeBeyond", score: 5 },
  { key: "qima" as const, label: "QIMA", score: 3.5 },
];

export default function ComparePage() {
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  const filtered =
    categoryFilter === "all"
      ? FEATURES
      : FEATURES.filter((f) => f.category === categoryFilter);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-sgs-dark py-16 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-3xl px-6">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/15">
              <GitCompareArrows className="h-7 w-7 text-primary" />
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-primary-foreground">
              Feature Comparison Matrix
            </h1>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              {FEATURES.length} features scored across 4 platforms. CARLOS leads at {PLATFORMS[0].score}/{FEATURES.length}.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Scores bar */}
      <section className="mx-auto max-w-5xl px-6 py-8">
        <div className="grid grid-cols-4 gap-3 mb-8">
          {PLATFORMS.map((p) => (
            <Card key={p.key} className={p.key === "carlos" ? "border-primary/30" : ""}>
              <CardContent className="py-4 text-center">
                <p className="font-display text-2xl font-bold text-foreground">{p.score}</p>
                <p className="text-xs text-muted-foreground">/{FEATURES.length}</p>
                <p className="text-sm font-medium mt-1">{p.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 mb-6">
          <Filter className="h-4 w-4 text-muted-foreground" />
          {CATEGORIES.map((cat) => (
            <Button
              key={cat.id}
              variant={categoryFilter === cat.id ? "default" : "outline"}
              size="sm"
              className="text-xs"
              onClick={() => setCategoryFilter(cat.id)}
            >
              {cat.label}
            </Button>
          ))}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 pr-4 text-muted-foreground font-medium w-1/4">Feature</th>
                {PLATFORMS.map((p) => (
                  <th
                    key={p.key}
                    className={`text-center py-3 px-3 font-medium ${
                      p.key === "carlos" ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {p.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((feature, i) => (
                <motion.tr
                  key={feature.label}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.02 }}
                  className="border-b border-border/50 hover:bg-muted/30 transition-colors"
                >
                  <td className="py-3 pr-4">
                    <p className="font-medium text-foreground">{feature.label}</p>
                    {feature.description && (
                      <p className="text-[11px] text-muted-foreground mt-0.5">{feature.description}</p>
                    )}
                  </td>
                  {PLATFORMS.map((p) => (
                    <td key={p.key} className="text-center py-3 px-3">
                      <CompareValueCell
                        value={feature[p.key]}
                        caveat={feature[`${p.key}Caveat` as keyof typeof feature] as string | undefined}
                        isCarlos={p.key === "carlos"}
                      />
                    </td>
                  ))}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-muted-foreground text-center mt-6">
          Scoring: ✅ Full = 1pt · ⚠️ Partial = 0.5pt · ❌ None = 0pt. Audited February 2026.
        </p>
      </section>
    </div>
  );
}

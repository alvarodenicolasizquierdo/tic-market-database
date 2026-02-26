import { motion } from "framer-motion";
import { FileText, Download, Eye } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { trackCollateral } from "@/utils/clarityTracking";

interface CollateralItem {
  title: string;
  description: string;
  type: "brief" | "report" | "one-pager";
  format: string;
  url?: string;
}

const ITEMS: CollateralItem[] = [
  {
    title: "TIC Competitive Intelligence Brief v2",
    description: "Full competitive landscape analysis — 10 companies profiled, funding data, threat assessments, and strategic positioning.",
    type: "brief",
    format: "DOCX",
  },
  {
    title: "Consolidated Market Report",
    description: "Executive summary of the TIC digital shift, key findings, market sizing, and regulatory drivers.",
    type: "report",
    format: "Markdown",
    url: "/report",
  },
  {
    title: "CARLOS One-Pager",
    description: "High-level overview of CARLOS capabilities for executive conversations.",
    type: "one-pager",
    format: "PDF",
  },
];

const TYPE_COLORS: Record<string, string> = {
  brief: "text-accent-blue",
  report: "text-accent-green",
  "one-pager": "text-accent-purple",
};

export default function CollateralPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-sgs-dark py-16 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-3xl px-6">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/15">
              <FileText className="h-7 w-7 text-primary" />
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-primary-foreground">
              Sales Collateral
            </h1>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              All the materials you need for your next client conversation. Grab what you need before the call.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-3xl px-6 py-12">
        <div className="space-y-4">
          {ITEMS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
            >
              <Card className="card-hover">
                <CardContent className="p-5 flex items-start gap-4">
                  <FileText className={`h-5 w-5 mt-0.5 ${TYPE_COLORS[item.type] || "text-primary"}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-sm font-semibold">{item.title}</h3>
                      <Badge variant="outline" className="text-[10px]">{item.format}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
                    <div className="flex gap-2 mt-3">
                      {item.url ? (
                        <a href={item.url}>
                          <Button
                            variant="outline"
                            size="sm"
                            className="gap-1.5 text-xs"
                            onClick={() => trackCollateral("view", item.title)}
                          >
                            <Eye className="h-3 w-3" />
                            View
                          </Button>
                        </a>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-1.5 text-xs"
                          onClick={() => trackCollateral("download", item.title)}
                        >
                          <Download className="h-3 w-3" />
                          Download
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <p className="text-xs text-muted-foreground text-center mt-8">
          Need something specific? Submit a request via the Feedback Hub.
        </p>
      </section>
    </div>
  );
}

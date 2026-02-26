import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, LayoutGrid } from "lucide-react";
import { APPS } from "@/config/constants";
import { trackAppExit } from "@/utils/clarityTracking";

export default function AppsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-sgs-dark py-16 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-3xl px-6">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/15">
              <LayoutGrid className="h-7 w-7 text-primary" />
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-primary-foreground">
              The CARLOS Suite
            </h1>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              {APPS.length} integrated applications — click any card to launch.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Apps */}
      <section className="mx-auto max-w-5xl px-6 py-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                <Card className="card-hover h-full group">
                  <CardContent className="p-6">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-lg mb-4"
                      style={{ backgroundColor: `${app.color}20` }}
                    >
                      <Icon className="h-6 w-6" style={{ color: app.color }} />
                    </div>
                    <h3 className="font-display text-lg font-semibold mb-1">{app.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{app.tagline}</p>
                    <Badge variant="outline" className="text-[10px] mb-4">
                      {app.screens} screens
                    </Badge>
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackAppExit(app.id, app.name)}
                    >
                      <Button variant="outline" size="sm" className="w-full gap-2">
                        <ExternalLink className="h-3 w-3" />
                        Launch
                      </Button>
                    </a>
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

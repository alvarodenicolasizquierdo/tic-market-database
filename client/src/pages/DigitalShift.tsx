import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { tagScreen } from "@/utils/clarityTracking";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  TrendingUp, DollarSign, Leaf, BarChart3, ChevronDown, ChevronUp,
  Shield, AlertTriangle, X, Building2, Globe2,
} from "lucide-react";

const KPI = [
  { label: "TIC Market Size", value: "$250B+", sub: "Global Estimate", icon: BarChart3 },
  { label: "Digital CAGR", value: "~18.5%", sub: "vs 3.5% Legacy Avg", icon: TrendingUp },
  { label: "Est. Tech Funding", value: "$450M+", sub: "Last 5 Years", icon: DollarSign },
  { label: "Key Trend", value: "ESG & Traceability", sub: "Primary Growth Driver", icon: Leaf },
];

type Company = { name: string; category: string; founded: string; hq: string; funding: string; growth: string; strengths: string[]; weaknesses: string[]; summary: string };

const COMPANIES: Company[] = [
  { name: "Inspectorio", category: "Supply Chain & Quality", founded: "2016", hq: "Minneapolis, US", funding: "$39M Series B", growth: "~45% YoY", strengths: ["Broad supplier network (800+ brands)", "AI-driven risk scoring", "Strong APAC presence"], weaknesses: ["Limited upstream traceability", "AI lacks explainability depth", "No certification capability"], summary: "Leading SaaS QC platform connecting brands and suppliers with real-time quality & compliance data." },
  { name: "Sourcemap", category: "ESG & Traceability", founded: "2011", hq: "New York, US", funding: "$20M Series B", growth: "~35% YoY", strengths: ["Deep multi-tier supply chain mapping", "Strong ESG positioning", "Regulatory readiness"], weaknesses: ["Relies on self-reported data", "Limited quality features", "Smaller network"], summary: "Supply chain mapping and traceability platform focused on ESG compliance." },
  { name: "TradeBeyond", category: "Retail PLM", founded: "2018", hq: "Hong Kong", funding: "PE-backed", growth: "~15% YoY", strengths: ["End-to-end retail PLM", "Strong in apparel", "Integrated supplier mgmt"], weaknesses: ["Weak network effects", "Legacy architecture", "Limited AI"], summary: "Retail-focused PLM and supply chain platform." },
  { name: "QIMA", category: "Supply Chain & Quality", founded: "2005", hq: "Hong Kong", funding: "$75M (PE)", growth: "~12% YoY", strengths: ["Large inspector network", "Self-serve booking", "Brand recognition"], weaknesses: ["Traditional audit model", "Low AI adoption", "Commoditised fees"], summary: "One of the largest independent QC and compliance providers." },
  { name: "Sedex", category: "ESG & Traceability", founded: "2001", hq: "London, UK", funding: "Non-profit", growth: "~10% YoY", strengths: ["Massive SMETA database", "85K+ members", "Trusted by retailers"], weaknesses: ["Legacy UX", "Slow innovation", "Not AI-enabled"], summary: "Member-driven ethical trade platform." },
  { name: "Worldly (Higg)", category: "ESG & Traceability", founded: "2019", hq: "Oakland, US", funding: "$100M+", growth: "~25% YoY", strengths: ["De-facto ESG measurement", "Strong brand partnerships", "Science-based"], weaknesses: ["Greenwashing scrutiny", "Self-assessed data", "Narrow focus"], summary: "Environmental impact measurement platform." },
];

const NAV_ITEMS = ["Executive Summary", "The Challengers", "Strategic Outlook"] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.06, duration: 0.35 } }),
};

export default function DigitalShiftPage() {
  const [activeSection, setActiveSection] = useState<string>(NAV_ITEMS[0]);
  const [filter, setFilter] = useState<string>("All");
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [openRisks, setOpenRisks] = useState<Record<string, boolean>>({});

  useEffect(() => { tagScreen("digital-shift"); }, []);

  const filtered = filter === "All" ? COMPANIES : COMPANIES.filter(c => c.category === filter);

  const scrollTo = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background">
      <nav className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl flex items-center gap-6 px-6 overflow-x-auto">
          <span className="font-display font-bold text-primary text-sm whitespace-nowrap py-3">TICIntel</span>
          {NAV_ITEMS.map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className={`whitespace-nowrap py-3 text-xs font-medium transition-colors border-b-2 ${
                activeSection === item ? "border-primary text-primary font-semibold" : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </nav>

      {/* Executive Summary */}
      <section id="Executive Summary" className="mx-auto max-w-6xl px-6 py-16">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">The Rise of Digital Platforms in TIC</h1>
          <p className="text-muted-foreground max-w-3xl text-base leading-relaxed">
            The $250B+ Testing, Inspection, and Certification industry is undergoing a pivotal shift. While legacy giants grow at 3-5%, digital-native platforms are seeing growth rates exceeding 40%.
          </p>
        </motion.div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-10">
          {KPI.map((k, i) => (
            <motion.div key={k.label} custom={i} initial="hidden" animate="visible" variants={fadeUp}>
              <Card className="h-full"><CardContent className="p-5 text-center">
                <k.icon className="h-5 w-5 text-primary mx-auto mb-2" />
                <p className="text-xs text-muted-foreground">{k.label}</p>
                <p className="font-display text-2xl font-bold text-foreground mt-1">{k.value}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{k.sub}</p>
              </CardContent></Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* The Challengers */}
      <section id="The Challengers" className="bg-muted/30 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-2xl font-bold text-foreground mb-1">The Digital Challengers</h2>
          <p className="text-sm text-muted-foreground mb-8 max-w-2xl">Explore the profiles of the fastest-growing companies disrupting TIC.</p>
          <div className="flex flex-wrap gap-2 mb-8">
            {["All", "Supply Chain & Quality", "ESG & Traceability", "Retail PLM"].map((f) => (
              <Button key={f} size="sm" variant={filter === f ? "default" : "outline"} onClick={() => setFilter(f)} className="text-xs">{f}</Button>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((c, i) => (
              <motion.div key={c.name} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <Card className="cursor-pointer card-hover h-full" onClick={() => setSelectedCompany(c)}>
                  <CardContent className="p-5 flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10"><Building2 className="h-4 w-4 text-primary" /></div>
                      <div>
                        <h3 className="font-display text-sm font-semibold text-foreground">{c.name}</h3>
                        <Badge variant="outline" className="text-[10px]">{c.category}</Badge>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{c.summary}</p>
                    <div className="flex items-center gap-3 mt-auto text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Globe2 className="h-3 w-3" />{c.hq}</span>
                      <span className="flex items-center gap-1"><TrendingUp className="h-3 w-3 text-accent-green" />{c.growth}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {selectedCompany && (
            <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedCompany(null)}>
              <motion.div className="bg-card rounded-xl shadow-xl max-w-lg w-full p-6 relative" initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} onClick={(e) => e.stopPropagation()}>
                <button className="absolute top-3 right-3 text-muted-foreground hover:text-foreground" onClick={() => setSelectedCompany(null)}><X className="h-5 w-5" /></button>
                <h3 className="font-display text-xl font-bold text-foreground">{selectedCompany.name}</h3>
                <Badge variant="outline" className="mt-1 text-xs">{selectedCompany.category}</Badge>
                <p className="text-sm text-muted-foreground mt-3">{selectedCompany.summary}</p>
                <div className="grid grid-cols-3 gap-3 mt-4 text-xs">
                  <div className="bg-muted/50 rounded-md p-2 text-center"><span className="block text-muted-foreground">Founded</span><span className="font-semibold">{selectedCompany.founded}</span></div>
                  <div className="bg-muted/50 rounded-md p-2 text-center"><span className="block text-muted-foreground">Funding</span><span className="font-semibold">{selectedCompany.funding}</span></div>
                  <div className="bg-muted/50 rounded-md p-2 text-center"><span className="block text-muted-foreground">Growth</span><span className="font-semibold text-accent-green">{selectedCompany.growth}</span></div>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div><h4 className="text-xs font-semibold text-accent-green mb-1">Strengths</h4><ul className="text-xs text-muted-foreground space-y-1">{selectedCompany.strengths.map(s => <li key={s} className="flex gap-1.5"><span className="text-accent-green">+</span>{s}</li>)}</ul></div>
                  <div><h4 className="text-xs font-semibold text-destructive mb-1">Weaknesses</h4><ul className="text-xs text-muted-foreground space-y-1">{selectedCompany.weaknesses.map(w => <li key={w} className="flex gap-1.5"><span className="text-destructive">-</span>{w}</li>)}</ul></div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Strategic Outlook */}
      <section id="Strategic Outlook" className="bg-muted/30 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-2xl font-bold text-foreground mb-1">Strategic Implications & Risks</h2>
          <p className="text-sm text-muted-foreground mb-8">What this shift means for incumbents and the industry.</p>
          <div className="grid gap-6 md:grid-cols-2">
            <Card><CardContent className="p-6">
              <h3 className="font-display font-semibold text-foreground flex items-center gap-2 mb-4"><Shield className="h-4 w-4 text-primary" /> Incumbent Strategy</h3>
              {[
                { title: '"Phygital" Hybrid Models', desc: 'Leveraging massive physical footprint to feed proprietary data platforms.' },
                { title: "Strategic M&A", desc: "Acquiring niche software players to plug capability gaps." },
                { title: "Certification-as-a-Service", desc: "Moving from transaction-based fees to subscription models." },
              ].map((s) => {
                const key = `inc-${s.title}`;
                return (
                  <div key={key} className="mb-3">
                    <button className="flex items-center justify-between w-full text-left" onClick={() => setOpenRisks(p => ({ ...p, [key]: !p[key] }))}>
                      <span className="text-sm font-medium text-foreground">{s.title}</span>
                      {openRisks[key] ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
                    </button>
                    <AnimatePresence>{openRisks[key] && (
                      <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="text-xs text-muted-foreground mt-1 leading-relaxed overflow-hidden">{s.desc}</motion.p>
                    )}</AnimatePresence>
                  </div>
                );
              })}
            </CardContent></Card>
            <Card className="border-destructive/20"><CardContent className="p-6">
              <h3 className="font-display font-semibold text-foreground flex items-center gap-2 mb-4"><AlertTriangle className="h-4 w-4 text-destructive" /> Key Risks</h3>
              {[
                { title: "Data Integrity Gap", desc: 'Pure platforms rely on self-reported supplier data without physical validation.' },
                { title: "Platform Commoditisation", desc: "Basic traceability becoming a regulatory commodity, compressing margins." },
                { title: "Regulatory Fragmentation", desc: "Diverging standards between EU, US, and Asia create scaling challenges." },
              ].map((r) => {
                const key = `risk-${r.title}`;
                return (
                  <div key={key} className="mb-3">
                    <button className="flex items-center justify-between w-full text-left" onClick={() => setOpenRisks(p => ({ ...p, [key]: !p[key] }))}>
                      <span className="text-sm font-medium text-foreground">{r.title}</span>
                      {openRisks[key] ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
                    </button>
                    <AnimatePresence>{openRisks[key] && (
                      <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="text-xs text-muted-foreground mt-1 leading-relaxed overflow-hidden">{r.desc}</motion.p>
                    )}</AnimatePresence>
                  </div>
                );
              })}
            </CardContent></Card>
          </div>
        </div>
      </section>

      <div className="text-center py-8 text-xs text-muted-foreground border-t">
        Analysis based on public filings, Crunchbase, Pitchbook, and press releases (2020-2024).
      </div>
    </div>
  );
}

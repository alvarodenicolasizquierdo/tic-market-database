import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Settings, Save } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { STORAGE_KEYS } from "@/config/constants";

export default function SettingsPage() {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      setName(localStorage.getItem(STORAGE_KEYS.presenterName) || "");
      setTitle(localStorage.getItem(STORAGE_KEYS.presenterTitle) || "");
    } catch { /* ignore */ }
  }, []);

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEYS.presenterName, name.trim());
      localStorage.setItem(STORAGE_KEYS.presenterTitle, title.trim());
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch { /* ignore */ }
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-sgs-dark py-16 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-3xl px-6">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/15">
              <Settings className="h-7 w-7 text-primary" />
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-primary-foreground">
              Settings
            </h1>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Personalise your CARLOS Hub experience.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-lg px-6 py-12">
        <Card>
          <CardContent className="p-6 space-y-5">
            <h2 className="font-display text-lg font-semibold">Presenter Profile</h2>
            <p className="text-sm text-muted-foreground">
              These details appear in the presenter framing sections and demo talk tracks.
            </p>

            <div className="space-y-2">
              <Label htmlFor="name">Your Name</Label>
              <Input
                id="name"
                placeholder="e.g. Álvaro"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="title">Your Title</Label>
              <Input
                id="title"
                placeholder="e.g. Digital Product Lead"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <Button onClick={handleSave} className="w-full gap-2">
              <Save className="h-4 w-4" />
              {saved ? "Saved!" : "Save Settings"}
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

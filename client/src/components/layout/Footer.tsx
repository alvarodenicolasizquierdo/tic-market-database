export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50 px-6 py-4">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} SGS SA · CARLOS — Compliance & Assurance Retail Lifecycle Operating System</p>
        <p className="font-display font-medium tracking-wider text-primary/80">
          T Hub · Internal Use Only
        </p>
      </div>
    </footer>
  );
}

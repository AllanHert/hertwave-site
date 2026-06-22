export const BrowserMockup = () => {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-muted/50 shadow-2xl shadow-brand-primary/5">
      <div className="flex items-center gap-2 border-b border-border bg-background px-4 py-3">
        <div className="flex gap-1.5">
          <div className="size-3 rounded-full bg-red-400" />
          <div className="size-3 rounded-full bg-yellow-400" />
          <div className="size-3 rounded-full bg-green-400" />
        </div>
        <div className="mx-4 flex-1">
          <div className="mx-auto h-6 max-w-xs rounded-md bg-muted" />
        </div>
      </div>

      <div className="aspect-[16/9] bg-gradient-to-br from-brand-primary/5 via-background to-brand-secondary/5 p-6 md:p-10">
        <div className="flex h-full flex-col gap-4 rounded-lg border border-border/50 bg-background/80 p-6 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="size-8 rounded-lg bg-brand-primary/20" />
            <div className="h-4 w-32 rounded bg-muted" />
            <div className="ml-auto flex gap-2">
              <div className="h-4 w-16 rounded bg-muted" />
              <div className="h-4 w-16 rounded bg-muted" />
            </div>
          </div>

          <div className="grid flex-1 grid-cols-3 gap-4">
            <div className="col-span-2 rounded-lg bg-gradient-to-br from-brand-primary/10 to-brand-primary/5 p-4">
              <div className="mb-3 h-3 w-24 rounded bg-brand-primary/20" />
              <div className="mb-4 h-6 w-40 rounded bg-brand-primary/30" />
              <div className="space-y-2">
                <div className="h-2 w-full rounded bg-muted" />
                <div className="h-2 w-4/5 rounded bg-muted" />
                <div className="h-2 w-3/5 rounded bg-muted" />
              </div>
            </div>
            <div className="space-y-4">
              <div className="rounded-lg border border-border/50 bg-muted/50 p-3">
                <div className="mb-2 h-2 w-12 rounded bg-muted" />
                <div className="h-5 w-16 rounded bg-brand-primary/20" />
              </div>
              <div className="rounded-lg border border-border/50 bg-muted/50 p-3">
                <div className="mb-2 h-2 w-12 rounded bg-muted" />
                <div className="h-5 w-16 rounded bg-emerald-500/20" />
              </div>
              <div className="rounded-lg border border-border/50 bg-muted/50 p-3">
                <div className="mb-2 h-2 w-12 rounded bg-muted" />
                <div className="h-5 w-16 rounded bg-amber-500/20" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

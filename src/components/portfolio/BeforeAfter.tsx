type BeforeAfterProps = {
  before: string[];
  after: string[];
};

export function BeforeAfter({ before, after }: BeforeAfterProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <div className="border border-border bg-muted-background/40 p-5 sm:p-6">
        <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">
          Before
        </h3>
        <ul className="mt-4 space-y-2.5">
          {before.map((item) => (
            <li key={item} className="flex gap-2 text-sm text-foreground/90">
              <span className="text-muted" aria-hidden="true">
                ·
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="border border-naki-green/20 bg-naki-green/[0.04] p-5 sm:p-6">
        <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-naki-green-muted">
          After
        </h3>
        <ul className="mt-4 space-y-2.5">
          {after.map((item) => (
            <li key={item} className="flex gap-2 text-sm text-foreground/90">
              <span className="text-naki-green" aria-hidden="true">
                ·
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

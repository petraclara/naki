type PricingNoteProps = {
  className?: string;
};

export function PricingNote({ className }: PricingNoteProps) {
  return (
    <aside
      className={className}
      aria-label="Pricing guidance"
    >
      <p className="text-sm text-muted text-pretty">
        Starting prices are guides only. Final pricing depends on project
        scope. For complex digitization work, NAKI recommends an assessment
        before quotation.
      </p>
    </aside>
  );
}

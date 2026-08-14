import { cn } from "@/lib/utils";

type BadgeProps = {
  children: React.ReactNode;
  className?: string;
  tone?: "neutral" | "green" | "amber";
};

const tones = {
  neutral: "bg-muted-background text-muted border-border",
  green: "bg-naki-green/8 text-naki-green-muted border-naki-green/15",
  amber: "bg-naki-amber/10 text-naki-amber-hover border-naki-amber/20",
} as const;

export function Badge({ children, className, tone = "neutral" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-wide",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

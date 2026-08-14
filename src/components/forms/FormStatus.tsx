import { cn } from "@/lib/utils";

type FormStatusProps = {
  tone: "success" | "error";
  title: string;
  message: string;
  className?: string;
};

export function FormStatus({ tone, title, message, className }: FormStatusProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "rounded-md border px-4 py-3",
        tone === "success"
          ? "border-success/25 bg-success/5 text-naki-green-dark"
          : "border-error/25 bg-error/5 text-error",
        className,
      )}
    >
      <p className="text-sm font-semibold">{title}</p>
      <p className="mt-1 text-sm opacity-90">{message}</p>
    </div>
  );
}

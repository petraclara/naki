import { Children, cloneElement, isValidElement } from "react";
import { cn } from "@/lib/utils";

type FormFieldProps = {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
};

export function FormField({
  id,
  label,
  error,
  hint,
  required,
  className,
  children,
}: FormFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy =
    [errorId, hintId].filter(Boolean).join(" ") || undefined;

  const enhancedChildren = Children.map(children, (child) => {
    if (!isValidElement(child)) return child;

    const childProps = child.props as {
      id?: string;
      "aria-describedby"?: string;
      "aria-invalid"?: boolean | "true" | "false";
      "aria-required"?: boolean | "true" | "false";
    };

    // Only enhance the primary control (matching field id)
    if (childProps.id && childProps.id !== id) {
      return child;
    }

    return cloneElement(child as React.ReactElement<Record<string, unknown>>, {
      id,
      "aria-invalid": error ? true : undefined,
      "aria-required": required ? true : undefined,
      "aria-describedby": describedBy,
    });
  });

  return (
    <div className={cn("space-y-1.5", className)}>
      <label htmlFor={id} className="block text-sm font-semibold text-naki-green-dark">
        {label}
        {required ? (
          <>
            <span className="text-naki-amber" aria-hidden="true">
              {" "}
              *
            </span>
            <span className="sr-only"> (required)</span>
          </>
        ) : (
          <span className="sr-only"> (optional)</span>
        )}
      </label>
      {enhancedChildren}
      {hint && !error ? (
        <p id={hintId} className="text-xs text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="text-xs font-medium text-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export const fieldControlClassName =
  "w-full min-h-11 rounded-md border border-border bg-card px-3.5 py-2.5 text-sm text-foreground shadow-sm transition-colors placeholder:text-muted/70 focus-visible:border-naki-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-naki-green/20";

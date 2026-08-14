import Link from "next/link";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-naki-green text-white hover:bg-naki-green-dark shadow-sm",
  secondary:
    "bg-transparent text-naki-green border border-naki-green/25 hover:border-naki-green/50 hover:bg-naki-green/5",
  accent:
    "bg-naki-amber text-white hover:bg-naki-amber-hover shadow-sm",
  ghost:
    "bg-transparent text-naki-green hover:bg-naki-green/5",
  whatsapp:
    "bg-[#128C7E] text-white hover:bg-[#0e6e63] shadow-sm",
} as const;

const sizes = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-sm sm:text-base",
  lg: "h-12 px-6 text-base",
} as const;

type ButtonVariant = keyof typeof variants;
type ButtonSize = keyof typeof sizes;

type CommonProps = {
  children: React.ReactNode;
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
};

type ButtonAsButton = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  "aria-label"?: string;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

function buttonClasses({
  variant = "primary",
  size = "md",
  fullWidth,
  className,
}: Pick<CommonProps, "variant" | "size" | "fullWidth" | "className">) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-md font-semibold tracking-tight transition-colors",
    "min-h-11 touch-manipulation",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    "disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    fullWidth && "w-full",
    className,
  );
}

export function Button(props: ButtonProps) {
  if ("href" in props && props.href) {
    const {
      children,
      className,
      variant = "primary",
      size = "md",
      fullWidth,
      href,
      target,
      rel,
      onClick,
      "aria-label": ariaLabel,
    } = props;

    const classes = buttonClasses({ variant, size, fullWidth, className });
    const external =
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:");

    if (external) {
      return (
        <a
          href={href}
          target={target}
          rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
          className={classes}
          onClick={onClick}
          aria-label={ariaLabel}
        >
          {children}
        </a>
      );
    }

    return (
      <Link
        href={href}
        className={classes}
        onClick={onClick}
        aria-label={ariaLabel}
        target={target}
        rel={rel}
      >
        {children}
      </Link>
    );
  }

  const {
    children,
    className,
    variant = "primary",
    size = "md",
    fullWidth,
    type = "button",
    ...rest
  } = props as ButtonAsButton;

  return (
    <button
      type={type}
      className={buttonClasses({ variant, size, fullWidth, className })}
      {...rest}
    >
      {children}
    </button>
  );
}

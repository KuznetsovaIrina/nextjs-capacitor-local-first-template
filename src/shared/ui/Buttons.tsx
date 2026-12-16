import { useId, type ButtonHTMLAttributes, type ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-11 px-4 text-sm",
  md: "min-h-[52px] px-5 text-base",
  lg: "min-h-[60px] px-6 text-lg",
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-background shadow-sm hover:bg-accent-hover disabled:hover:bg-accent",
  secondary:
    "border border-border-strong bg-surface-secondary text-foreground hover:bg-border/60",
  ghost: "bg-transparent text-foreground hover:bg-surface-secondary",
};

const interactiveClasses =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold " +
  "transition-[transform,background-color,box-shadow] duration-300 " +
  "ease-[cubic-bezier(0.34,1.56,0.64,1)] active:scale-[0.96] " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent " +
  "focus-visible:ring-offset-2 focus-visible:ring-offset-background " +
  "disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none";

export function Button({
  variant = "primary",
  size = "md",
  startIcon,
  endIcon,
  type = "button",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${interactiveClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {startIcon && (
        <span aria-hidden="true" className="inline-flex shrink-0">
          {startIcon}
        </span>
      )}
      {children}
      {endIcon && (
        <span aria-hidden="true" className="inline-flex shrink-0">
          {endIcon}
        </span>
      )}
    </button>
  );
}

type IconButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> & {
  icon: ReactNode;
  tooltip: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const iconSizeClasses: Record<ButtonSize, string> = {
  sm: "size-11",
  md: "size-[52px]",
  lg: "size-[60px]",
};

export function IconButton({
  icon,
  tooltip,
  variant = "ghost",
  size = "md",
  type = "button",
  className = "",
  "aria-label": ariaLabel,
  ...props
}: IconButtonProps) {
  const tooltipId = useId();

  return (
    <span className="group relative inline-flex">
      <button
        type={type}
        aria-label={ariaLabel ?? tooltip}
        aria-describedby={tooltipId}
        title={tooltip}
        className={`${interactiveClasses} ${iconSizeClasses[size]} ${variantClasses[variant]} ${className}`}
        {...props}
      >
        <span aria-hidden="true" className="inline-flex shrink-0">
          {icon}
        </span>
      </button>
      <span
        id={tooltipId}
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-foreground px-2.5 py-1.5 text-xs font-medium text-background opacity-0 shadow-md transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 group-active:opacity-100"
      >
        {tooltip}
      </span>
    </span>
  );
}

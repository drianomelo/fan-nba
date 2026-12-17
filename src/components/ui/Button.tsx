import type { ComponentPropsWithoutRef } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonSize = "sm" | "md";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const buttonVariants: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primary-foreground enabled:hover:bg-primary-hover",

  secondary:
    "border border-border bg-surface text-foreground enabled:hover:bg-background",

  ghost: "bg-transparent text-foreground enabled:hover:bg-foreground/10",
};

const buttonSizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-base",
};

const baseStyles = `
  inline-flex items-center justify-center gap-2
  rounded-lg font-semibold
  cursor-pointer transition-colors
  focus-visible:outline-2
  focus-visible:outline-offset-2
  focus-visible:outline-primary
  disabled:cursor-not-allowed
  disabled:opacity-50
`;

export function Button({
  variant = "primary",
  size = "md",
  type = "button",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`
        ${baseStyles}
        ${buttonVariants[variant]}
        ${buttonSizes[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}

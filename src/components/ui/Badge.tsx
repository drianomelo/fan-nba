import type { ComponentPropsWithoutRef } from "react";

type BadgeVariant = "live" | "scheduled" | "finished" | "postponed";

type BadgeProps = ComponentPropsWithoutRef<"span"> & {
  variant: BadgeVariant;
};

const badgeVariants: Record<BadgeVariant, string> = {
  live: "bg-live/10 text-live",
  scheduled: "bg-primary/10 text-primary",
  finished: "bg-muted/10 text-muted",
  postponed: "bg-amber-100 text-amber-900",
};

const baseStyles = `
  inline-flex items-center gap-1.5
  rounded-full
  px-2.5 py-1
  text-xs font-bold
  whitespace-nowrap
`;

export function Badge({
  variant,
  className = "",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      {...props}
      className={`${baseStyles} ${badgeVariants[variant]} ${className}`}
    >
      {variant === "live" && (
        <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      )}
      {children}
    </span>
  );
}

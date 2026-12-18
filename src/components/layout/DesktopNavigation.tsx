"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import type { NavigationItem } from "@/config/navigation";
import { isActiveRoute } from "./isActiveRoute";

type DesktopNavigationProps = {
  items: Pick<NavigationItem, "label" | "href" | "enabled">[];
};

export function DesktopNavigation({ items }: DesktopNavigationProps) {
  const pathname = usePathname();

  return (
    <ul className="flex items-center gap-10">
      {items.map((item) => {
        const isActive = isActiveRoute(pathname, item.href);

        return (
          <li key={item.href}>
            {item.enabled ? (
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={` relative py-2 font-heading text-sm font-bold transition-colors hover:text-primary ${isActive ? "text-primary" : "text-foreground"} `}
              >
                {item.label}

                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.75 rounded-full bg-primary"
                  />
                )}
              </Link>
            ) : (
              <span
                aria-disabled="true"
                className="cursor-not-allowed font-heading text-sm font-bold text-muted"
              >
                {item.label}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

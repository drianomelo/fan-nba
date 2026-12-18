"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navigationItems } from "@/config/navigation";
import { isActiveRoute } from "./isActiveRoute";

export function MobileNavigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Seções do HoopBase"
      className="fixed inset-x-0 bottom-0 z-50 rounded-t-2xl border-t border-border bg-surface pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-4">
        {navigationItems.map(({ href, label, icon: Icon, enabled }) => {
          const active = enabled && isActiveRoute(pathname, href);
          const content = (
            <>
              <Icon size={21} strokeWidth={active ? 2.4 : 1.8} aria-hidden="true" />
              {label}
            </>
          );
          const styles = "flex min-h-16 flex-col items-center justify-center gap-1 font-heading text-xs font-bold";

          return (
            <li key={href}>
              {enabled ? (
                <Link
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  className={`${styles} relative focus-visible:outline-offset-[-4px] focus-visible:outline-primary ${active ? "text-primary" : "text-foreground"}`}
                >
                  {active && (
                    <span aria-hidden="true" className="absolute top-0 h-0.75 w-8 rounded-full bg-primary" />
                  )}
                  {content}
                </Link>
              ) : (
                <span aria-disabled="true" className={`${styles} text-muted`}>
                  {content}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

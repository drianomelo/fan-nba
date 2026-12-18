import { Logo } from "@/components/brand/Logo";
import { navigationItems } from "@/config/navigation";
import { DesktopNavigation } from "./DesktopNavigation";
import Link from "next/link";

export function Header() {
  const desktopItems = navigationItems.map(({ label, href, enabled }) => ({
    label,
    href,
    enabled,
  }));

  const leftItems = desktopItems.slice(0, 2);
  const rightItems = desktopItems.slice(2);

  return (
    <header>
      <nav
        aria-label="Navegação principal"
        className="bg-surface rounded-b-2xl
        mx-auto grid h-16 w-full
        grid-cols-[1fr_auto_1fr] items-center
        px-4 sm:px-6
        lg:h-auto lg:max-w-fit lg:gap-x-10 lg:px-10 lg:pt-3 lg:pb-4
      "
      >
        <div className="hidden lg:block">
          <DesktopNavigation items={leftItems} />
        </div>

        <Link
          href="/"
          aria-label="HoopBase - Início"
          className="col-start-2 flex min-h-11 items-center justify-self-center lg:min-h-0"
        >
          <Logo variant="symbol" className="h-auto w-14 lg:w-16" />
        </Link>

        <div className="hidden lg:block">
          <DesktopNavigation items={rightItems} />
        </div>
      </nav>
    </header>
  );
}

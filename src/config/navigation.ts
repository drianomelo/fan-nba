import {
  House,
  Shield,
  Users,
  CalendarDays,
  type LucideIcon,
} from "lucide-react";

export type NavigationItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  enabled: boolean;
};

export const navigationItems: NavigationItem[] = [
  {
    label: "Início",
    href: "/",
    icon: House,
    enabled: true,
  },
  {
    label: "Franquias",
    href: "/teams",
    icon: Shield,
    enabled: false,
  },
  {
    label: "Jogadores",
    href: "/players",
    icon: Users,
    enabled: false,
  },
  {
    label: "Jogos",
    href: "/games",
    icon: CalendarDays,
    enabled: false,
  },
];

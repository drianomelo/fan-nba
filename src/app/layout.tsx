import type { Metadata } from "next";
import { Manrope, Plus_Jakarta_Sans, Barlow_Condensed } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "HoopBase",
    template: "%s | HoopBase",
  },
  description:
    "Acompanhe jogos, estatísticas, jogadores e franquias da NBA em um só lugar.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`
        ${manrope.variable}
        ${jakarta.variable}
        ${barlow.variable}
        h-full antialiased
      `}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}

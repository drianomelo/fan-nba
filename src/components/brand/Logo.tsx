import Image from "next/image";

type LogoVariant = "horizontal" | "symbol" | "dark" | "monochrome";

type LogoProps = {
  variant?: LogoVariant;
  className?: string;
};

type LogoAsset = {
  src: string;
  width: number;
  height: number;
};

const logoAssets: Record<LogoVariant, LogoAsset> = {
  horizontal: {
    src: "/brand/hoopbase.svg",
    width: 540,
    height: 84,
  },
  symbol: {
    src: "/brand/hoopbase-symbol.svg",
    width: 150,
    height: 84,
  },
  dark: {
    src: "/brand/hoopbase-dark.svg",
    width: 540,
    height: 84,
  },
  monochrome: {
    src: "/brand/hoopbase-monochrome.svg",
    width: 540,
    height: 84,
  },
};

export function Logo({ variant = "horizontal", className }: LogoProps) {
  const asset = logoAssets[variant];

  return (
    <Image
      src={asset.src}
      width={asset.width}
      height={asset.height}
      alt="HoopBase"
      className={className}
    />
  );
}

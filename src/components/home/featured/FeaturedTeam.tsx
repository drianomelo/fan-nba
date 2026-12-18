import Image from "next/image";
import { Play } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { featuredTeam } from "@/mocks/featured-team";

export function FeaturedTeam() {
  const { team, player, lastGame } = featuredTeam;
  const videoUrl: string | null = lastGame.highlightsUrl;
  const watchLabel = (
    <>
      <Play size={16} fill="currentColor" aria-hidden="true" />
      Assistir no YouTube
    </>
  );

  return (
    <section className="relative isolate grid min-w-0 items-center sm:grid-cols-[45%_55%]">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 select-none text-center font-display text-[clamp(4rem,23vw,16rem)] leading-none italic font-bold text-white/40 uppercase lg:text-[16vw] xl:translate-x-[3%]"
      >
        {team.city}
      </span>

      <div className="relative isolate w-2/3 max-w-64 justify-self-center sm:col-start-2 sm:row-start-1 sm:w-full sm:max-w-140 sm:-translate-x-[12%] md:-translate-x-[20%] lg:-translate-x-[15%] xl:-translate-x-[30%]">
        <Image
          src={team.logo}
          alt=""
          width={200}
          height={200}
          className="pointer-events-none absolute top-[45%] left-full -z-10 h-auto w-[36%] -translate-x-1/2 -translate-y-1/2 select-none sm:top-1/2 sm:left-[92%] xl:left-full xl:w-[40%]"
        />
        <Image
          src={player.image}
          alt={player.name}
          width={4000}
          height={4800}
          sizes="(max-width: 639px) min(67vw, 256px), (max-width: 1023px) 55vw, min(39vw, 560px)"
          className="h-auto w-full"
        />
      </div>

      <div className="relative mx-auto w-full max-w-md px-5 pt-5 text-center sm:col-start-1 sm:row-start-1 sm:pt-0 sm:pr-0 sm:text-left lg:pl-10">
        <h1 className="text-xs font-extrabold tracking-[0.30em] text-muted uppercase">
          Última partida
        </h1>
        <p className="mt-2 font-heading text-[clamp(2.25rem,10vw,3rem)] leading-none font-extrabold tracking-tight sm:mt-4 sm:text-[clamp(3rem,5vw,5rem)]">
          {team.name} <span className="text-muted">x</span>
          <br className="hidden sm:block" />{" "}
          {lastGame.opponent}
        </p>
        <p className="mt-3 flex items-center justify-center gap-3 font-display text-5xl leading-none font-normal tabular-nums sm:mt-4 sm:justify-start">
          {lastGame.teamScore}
          <span className="text-2xl mt-1 ml-1 text-muted">×</span>
          {lastGame.opponentScore}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:mt-6 sm:justify-start">
          {videoUrl ? (
            <a
              href={videoUrl}
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-6 font-semibold text-primary-foreground hover:bg-primary-hover"
            >
              {watchLabel}
            </a>
          ) : (
            <Button disabled title="Vídeo indisponível">{watchLabel}</Button>
          )}
        </div>
      </div>
    </section>
  );
}

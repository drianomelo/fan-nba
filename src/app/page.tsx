import { FeaturedTeam } from "@/components/home/featured/FeaturedTeam";
import { Header } from "@/components/layout/Header";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { featuredTeam } from "@/mocks/featured-team";

export default function Home() {
  const { background } = featuredTeam.team.theme;

  return (
    <div className="min-h-dvh bg-surface p-2 md:p-4 lg:p-6">
      <main
        className="relative isolate h-fit rounded-3xl"
        style={{
          backgroundColor: background.base,
          backgroundImage: background.gradient,
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 rounded-[inherit] bg-[url('/textures/grain.png')] mix-blend-overlay"
          style={{ opacity: background.noiseOpacity }}
        />
        <Header />
        <div
          className="
            pt-24
            pb-[calc(6rem+env(safe-area-inset-bottom))]
            lg:pb-0
          "
        >
          <div className="grid gap-y-6 lg:grid-cols-[minmax(0,1fr)_min(30%,26rem)]">
            <FeaturedTeam />

            <aside className="mx-4 rounded-3xl bg-surface p-6 lg:mx-0 lg:rounded-r-none">
              <h2 className="text-2xl">Corrida pelo MVP</h2>
            </aside>
          </div>
        </div>
      </main>

      <MobileNavigation />
    </div>
  );
}

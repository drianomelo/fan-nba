import { Header } from "@/components/layout/Header";
import { MobileNavigation } from "@/components/layout/MobileNavigation";

export default function Home() {
  return (
    <>
      <Header />

      <main className="mx-auto max-w-7xl px-4 pt-6 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:px-6 lg:px-8 lg:pb-6">
        <h1 className="text-3xl">Jogos de hoje</h1>
      </main>
      <MobileNavigation />
    </>
  );
}

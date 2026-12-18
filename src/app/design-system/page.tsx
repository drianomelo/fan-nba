import { Logo } from "@/components/brand/Logo";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const colors = [
  ["Primary", "bg-primary", "#1D428A"],
  ["Primary hover", "bg-primary-hover", "#16346E"],
  ["Primary foreground", "bg-primary-foreground", "#FFFFFF"],
  ["Foreground", "bg-foreground", "#0B1930"],
  ["Muted", "bg-muted", "#526078"],
  ["Live", "bg-live", "#C8102E"],
  ["Background", "bg-background", "#E4E8EF"],
  ["Surface", "bg-surface", "#FFFFFF"],
  ["Border", "bg-border", "#CBD2DC"],
] as const;

export default function DesignSystemPage() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-12 px-6 py-12">
      <header>
        <h1 className="text-5xl">
          Hoop<span className="text-primary">Base</span>
        </h1>

        <p className="mt-2 text-muted">Design System</p>
      </header>

      <section className="space-y-5">
        <h2 className="text-3xl">Identidade visual</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex min-h-40 items-center justify-center rounded-card bg-surface p-6">
            <Logo className="h-auto w-56" />
          </div>

          <div className="flex min-h-40 items-center justify-center rounded-card bg-foreground p-6">
            <Logo variant="dark" className="h-auto w-56" />
          </div>

          <div className="flex min-h-40 items-center justify-center rounded-card border border-border p-6">
            <Logo variant="monochrome" className="h-auto w-56" />
          </div>

          <div className="flex min-h-40 items-center justify-center rounded-card bg-surface p-6">
            <Logo variant="symbol" className="h-auto w-24" />
          </div>
        </div>
      </section>

      <section className="space-y-5">
        <h2 className="text-3xl">Tipografia</h2>

        <p className="font-heading text-4xl font-extrabold tracking-tight sm:text-6xl">
          Celtics x Knicks
        </p>

        <p className="font-heading text-4xl font-bold tracking-tight">
          Corrida pelo MVP
        </p>

        <p className="text-lg">Melhores momentos da rodada</p>

        <p className="text-muted">Atualizado em 17 de dezembro</p>

        <p className="font-display text-5xl font-bold tabular-nums sm:text-7xl">
          125 × 124
        </p>
      </section>

      <section className="space-y-5">
        <h2 className="text-3xl">Cores</h2>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {colors.map(([name, background, hex]) => (
            <div key={name} className="space-y-2">
              <div
                className={`h-24 rounded-card border border-border ${background}`}
              />
              <p className="font-semibold">{name}</p>
              <p className="text-sm text-muted">{hex}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <h2 className="text-3xl">Botões</h2>

        <div className="flex flex-wrap items-center gap-4">
          <Button>Primário</Button>

          <Button variant="secondary">Secundário</Button>

          <Button variant="ghost">Ghost</Button>
        </div>

        <h2 className="text-3xl">Botões Pequenos</h2>

        <div className="flex flex-wrap items-center gap-4">
          <Button size="sm">Primário</Button>

          <Button variant="secondary" size="sm">
            Secundário
          </Button>

          <Button variant="ghost" size="sm">
            Ghost
          </Button>
        </div>

        <h2 className="text-3xl">Botões Desabilitados</h2>

        <div className="flex flex-wrap items-center gap-4">
          <Button disabled>Primário</Button>

          <Button variant="secondary" disabled>
            Secundário
          </Button>

          <Button variant="ghost" disabled>
            Ghost
          </Button>
        </div>
      </section>

      <section className="space-y-5">
        <h2 className="text-3xl">Badges</h2>
        <div className="bg-background p-4 flex flex-wrap items-center gap-2">
          <Badge variant="live">Ao vivo</Badge>

          <Badge variant="scheduled">Agendado</Badge>

          <Badge variant="finished">Encerrado</Badge>

          <Badge variant="postponed">Adiado</Badge>
        </div>
        <div className="bg-surface p-4 flex flex-wrap rounded-card items-center gap-2">
          <Badge variant="live">Ao vivo</Badge>

          <Badge variant="scheduled">Agendado</Badge>

          <Badge variant="finished">Encerrado</Badge>

          <Badge variant="postponed">Adiado</Badge>
        </div>
      </section>
    </main>
  );
}

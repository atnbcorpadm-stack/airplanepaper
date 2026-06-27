import DesignCard from '../components/DesignCard'
import { designs } from '../data/designs'

export default function Designs() {
  return (
    <section className="relative">
      <div className="relative overflow-hidden">
        <div className="glow-orb glow-orb-primary left-1/4 top-0 h-[360px] w-[360px] -translate-y-1/2" />
        <div className="cyber-grid pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative z-10 mx-auto max-w-6xl px-5 pt-16 pb-6">
          <div className="font-mono text-xs uppercase tracking-[0.25em] text-primary/80">The fleet</div>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">Our designs</h1>
          <p className="mt-3 max-w-xl text-lg text-muted-foreground">
            Every plane is mapped so the artwork flows unbroken across each fold. Pick a ready-made
            build, or spec a fully custom one.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-10">
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {designs.map((d) => (
            <DesignCard key={d.slug} design={d} />
          ))}
        </div>
      </div>
    </section>
  )
}

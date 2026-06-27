import { Link } from 'react-router-dom'
import DesignCard from '../components/DesignCard'
import { featuredDesigns } from '../data/designs'

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="glow-orb glow-orb-primary left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/3 -translate-y-1/3" />
        <div className="glow-orb glow-orb-accent right-0 top-40 h-[360px] w-[360px]" />
        <div className="cyber-grid pointer-events-none absolute inset-0 opacity-40" />

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:py-28">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
              <span className="h-1.5 w-1.5 animate-glow-dot rounded-full bg-primary" />
              Custom aircraft system
            </span>
            <h1 className="mt-5 text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl">
              Paper planes,
              <br />
              <span className="gradient-text">re-engineered.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              Any theme, mapped across every fold and flight-tested for real distance. Order a single
              design or deploy a whole squadron by the case.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/designs"
                className="rounded-lg border border-primary/50 bg-primary/10 px-7 py-3.5 font-semibold text-primary transition hover:-translate-y-0.5 hover:neon-glow"
              >
                Browse the fleet
              </Link>
              <Link
                to="/how-it-works"
                className="rounded-lg border border-border px-7 py-3.5 font-medium text-foreground transition hover:border-accent/50 hover:text-accent"
              >
                How it works →
              </Link>
            </div>

            <div className="mt-10 flex gap-8">
              {[
                { k: '16', v: 'mapped panels' },
                { k: '100%', v: 'flight-tested' },
                { k: '∞', v: 'themes' },
              ].map((s) => (
                <div key={s.v}>
                  <div className="font-mono text-2xl font-bold text-foreground">{s.k}</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{s.v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 grid place-items-center">
            <div className="gradient-border relative w-full max-w-md rounded-2xl">
              <div className="glass relative overflow-hidden rounded-2xl p-2">
                <img
                  src="/photos/plane-grid.png"
                  alt="Kevin's custom paper airplane gliding over a neon synthwave grid"
                  className="animate-float w-full rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature strip */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="stagger-children grid gap-5 sm:grid-cols-3">
          {[
            { icon: '◈', title: 'Any theme', text: 'A pet, a flag, a team — the artwork wraps the entire airframe.' },
            { icon: '⤢', title: 'Built to fly', text: 'Each model is folded and flight-tested, not just printed.' },
            { icon: '⬡', title: 'Deploy by the case', text: 'Singles for fun, or cases of 50 for events and squadrons.' },
          ].map((f) => (
            <div key={f.title} className="cyber-card group rounded-2xl p-6">
              <div className="font-mono text-3xl text-primary transition group-hover:neon-text">{f.icon}</div>
              <h3 className="mt-4 text-xl font-bold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured designs */}
      <section className="mx-auto max-w-6xl px-5">
        <div className="flex items-end justify-between">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-primary/80">Fleet // featured</div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Signature builds</h2>
          </div>
          <Link to="/designs" className="font-mono text-sm uppercase tracking-wider text-primary hover:neon-text">
            All designs →
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredDesigns.map((d) => (
            <DesignCard key={d.slug} design={d} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto mt-20 max-w-6xl px-5">
        <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-card/40 px-8 py-16 text-center backdrop-blur-xl">
          <div className="glow-orb glow-orb-primary left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2" />
          <div className="cyber-grid pointer-events-none absolute inset-0 opacity-30" />
          <div className="relative z-10">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Got a theme? <span className="gradient-text">We&apos;ll build the plane.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-muted-foreground">
              Custom-skinned aircraft for parties, classrooms, and gifts — engineered around any idea.
            </p>
            <Link
              to="/contact"
              className="mt-7 inline-block rounded-lg border border-primary/50 bg-primary/10 px-8 py-3.5 font-semibold text-primary transition hover:-translate-y-0.5 hover:neon-glow"
            >
              Request a custom build
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

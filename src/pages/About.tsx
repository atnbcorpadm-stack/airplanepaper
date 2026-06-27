import { Link } from 'react-router-dom'

export default function About() {
  return (
    <section className="relative">
      <div className="relative overflow-hidden">
        <div className="glow-orb glow-orb-primary left-1/3 top-0 h-[360px] w-[360px] -translate-y-1/2" />
        <div className="cyber-grid pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative z-10 mx-auto max-w-3xl px-5 pt-16 pb-4">
          <div className="font-mono text-xs uppercase tracking-[0.25em] text-primary/80">Mission</div>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
            About <span className="gradient-text">Kevin&apos;s Paper Airplanes</span>
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-5">
        <div className="mt-4 space-y-5 text-lg text-muted-foreground">
          <p>
            Kevin&apos;s Paper Airplanes started with a simple question: what if a paper airplane
            could wear <em className="text-foreground">any</em> picture — and still fly great?
          </p>
          <p>
            Most printed planes slap a design on a flat page and call it done. The picture ends up
            chopped up the moment you fold it. We do the opposite: we map every design across the
            plane&apos;s panels first, so the art lines up across the wings and nose when folded.
          </p>
          <p>
            The result is a plane that looks like a finished product and throws like a real glider —
            built for kids, parties, classrooms, and anyone who likes watching good design take off.
          </p>
        </div>

        <div className="gradient-border mt-10 rounded-3xl">
          <div className="glass overflow-hidden rounded-3xl p-2">
            <img
              src="/photos/plane-sky.png"
              alt="A finished Kevin's paper airplane soaring through the clouds"
              className="w-full rounded-2xl object-cover"
            />
          </div>
        </div>

        <div className="relative mt-10 overflow-hidden rounded-3xl border border-primary/20 bg-card/40 px-8 py-12 text-center backdrop-blur-xl">
          <div className="glow-orb glow-orb-accent left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2" />
          <div className="relative z-10">
            <h2 className="text-2xl font-bold tracking-tight">Want a squadron for your event?</h2>
            <p className="mx-auto mt-2 max-w-md text-muted-foreground">
              We build custom batches by the case — themed to whatever you need.
            </p>
            <Link
              to="/contact"
              className="mt-5 inline-block rounded-lg border border-primary/50 bg-primary/10 px-7 py-3 font-semibold text-primary transition hover:-translate-y-0.5 hover:neon-glow"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

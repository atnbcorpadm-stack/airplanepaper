import { Link } from 'react-router-dom'

const steps = [
  { n: '01', title: 'Pick a theme', text: 'Choose a ready-made build or send us your idea — a pet, a flag, a team, a birthday.', icon: '◈' },
  { n: '02', title: 'We map the skin', text: 'Our system splits the artwork across 16 panels so it aligns across every fold.', icon: '⬡' },
  { n: '03', title: 'Print the sheet', text: 'A double-sided sheet — one art layer per side — ready to print or shipped to you.', icon: '⤓' },
  { n: '04', title: 'Fold & fly', text: 'Follow the fold lines; the artwork snaps into place on a plane tuned to actually fly.', icon: '⤢' },
]

export default function HowItWorks() {
  return (
    <section className="relative">
      <div className="relative overflow-hidden">
        <div className="glow-orb glow-orb-accent right-1/4 top-0 h-[360px] w-[360px] -translate-y-1/2" />
        <div className="cyber-grid pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative z-10 mx-auto max-w-5xl px-5 pt-16 pb-6">
          <div className="font-mono text-xs uppercase tracking-[0.25em] text-primary/80">System</div>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">How it works</h1>
          <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
            Every plane starts as one flat sheet split into matching panels. The magic is the
            mapping — so a single picture wraps cleanly across the wings, nose, and body once folded.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-5">
        <div className="stagger-children mt-8 grid gap-6 sm:grid-cols-2">
          {steps.map((s) => (
            <div key={s.n} className="cyber-card group rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-3xl text-primary transition group-hover:neon-text">{s.icon}</span>
                <span className="font-mono text-sm font-bold text-muted-foreground/40">{s.n}</span>
              </div>
              <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid items-center gap-8 overflow-hidden rounded-3xl border border-border bg-card/40 p-8 backdrop-blur-xl md:grid-cols-2">
          <div className="gradient-border rounded-2xl">
            <div className="glass overflow-hidden rounded-2xl p-1.5">
              <img
                src="/photos/plane-lasers.png"
                alt="A folded paper airplane showing its lettered panels"
                className="w-full rounded-xl object-cover"
              />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight">From flat sheet to flying machine</h2>
            <p className="mt-3 text-muted-foreground">
              The traced sheet is divided into lettered pieces that mirror left and right. That&apos;s
              what lets the art flow without breaking at the fold lines — the part most printed planes
              get wrong.
            </p>
            <Link
              to="/designs"
              className="mt-5 inline-block rounded-lg border border-primary/50 bg-primary/10 px-6 py-3 font-semibold text-primary transition hover:-translate-y-0.5 hover:neon-glow"
            >
              See the designs
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

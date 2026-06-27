import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div className="glow-orb glow-orb-primary left-1/2 top-1/3 h-[400px] w-[400px] -translate-x-1/2" />
      <div className="cyber-grid pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative z-10 mx-auto max-w-xl px-5 py-28 text-center">
        <div className="font-mono text-7xl font-bold text-primary neon-text">404</div>
        <h1 className="mt-4 text-4xl font-bold tracking-tight">Lost in the wind</h1>
        <p className="mt-3 text-muted-foreground">That page flew off the radar. Let&apos;s get you back.</p>
        <Link
          to="/"
          className="mt-7 inline-block rounded-lg border border-primary/50 bg-primary/10 px-7 py-3 font-semibold text-primary transition hover:-translate-y-0.5 hover:neon-glow"
        >
          Back to base
        </Link>
      </div>
    </section>
  )
}

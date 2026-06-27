import { Link } from 'react-router-dom'
import type { Design } from '../data/designs'

export default function DesignCard({ design }: { design: Design }) {
  const from = Math.min(...design.priceTiers.map((t) => t.price))
  return (
    <Link
      to={`/designs/${design.slug}`}
      className="cyber-card group flex flex-col overflow-hidden rounded-2xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={design.photos[0]}
          alt={design.name}
          loading="lazy"
          className="h-full w-full object-cover opacity-85 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
        {design.badge && (
          <span className="absolute left-3 top-3 rounded-md border border-primary/40 bg-background/70 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-primary backdrop-blur">
            {design.badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-primary/80">
          {design.theme}
        </div>
        <h3 className="mt-1.5 text-xl font-bold">{design.name}</h3>
        <p className="mt-2 flex-1 text-sm text-muted-foreground">{design.blurb}</p>
        <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-4">
          <span className="text-sm font-semibold">
            From <span className="gradient-text">${from}</span>
          </span>
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground transition group-hover:text-primary">
            View specs →
          </span>
        </div>
      </div>
    </Link>
  )
}

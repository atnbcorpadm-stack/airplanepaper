import type { PriceTier } from '../data/designs'

export default function PriceTiers({ tiers }: { tiers: PriceTier[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {tiers.map((t, i) => {
        const each = t.price / t.qty
        const best = i === tiers.length - 1
        return (
          <div
            key={t.label}
            className={`relative rounded-xl border p-4 transition ${
              best
                ? 'border-primary/50 bg-primary/5 neon-glow'
                : 'border-border bg-card/50 hover:border-primary/30'
            }`}
          >
            {best && (
              <span className="absolute -top-2 right-3 rounded-md bg-primary px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest text-primary-foreground">
                Best value
              </span>
            )}
            <div className="text-sm font-medium text-muted-foreground">{t.label}</div>
            <div className="mt-1 text-2xl font-bold">${t.price}</div>
            <div className="font-mono text-xs text-muted-foreground/70">${each.toFixed(2)} / plane</div>
          </div>
        )
      })}
    </div>
  )
}

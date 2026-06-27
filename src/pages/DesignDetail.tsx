import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getDesign } from '../data/designs'
import OrderButton from '../components/OrderButton'
import PriceTiers from '../components/PriceTiers'

export default function DesignDetail() {
  const { slug } = useParams()
  const design = slug ? getDesign(slug) : undefined
  const [active, setActive] = useState(0)

  if (!design) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-24 text-center">
        <h1 className="text-3xl font-bold">Design not found</h1>
        <Link to="/designs" className="mt-4 inline-block font-mono text-sm uppercase tracking-wider text-primary hover:neon-text">
          ← Back to all designs
        </Link>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <Link to="/designs" className="font-mono text-xs uppercase tracking-widest text-primary hover:neon-text">
        ← All designs
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        {/* Gallery */}
        <div>
          <div className="gradient-border rounded-2xl">
            <div className="glass relative overflow-hidden rounded-2xl p-2">
              <img
                src={design.photos[active]}
                alt={design.name}
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
            </div>
          </div>
          {design.photos.length > 1 && (
            <div className="mt-3 flex gap-3">
              {design.photos.map((p, i) => (
                <button
                  key={p}
                  onClick={() => setActive(i)}
                  className={`h-20 w-20 overflow-hidden rounded-lg border-2 transition ${
                    i === active ? 'border-primary neon-glow' : 'border-border opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={p} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          {design.badge && (
            <span className="inline-block rounded-md border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-primary">
              {design.badge}
            </span>
          )}
          <div className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-primary/80">
            {design.theme}
          </div>
          <h1 className="mt-1.5 text-4xl font-bold tracking-tight sm:text-5xl">{design.name}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{design.description}</p>

          <h2 className="mt-8 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Pricing
          </h2>
          <div className="mt-3">
            <PriceTiers tiers={design.priceTiers} />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <OrderButton amazonUrl={design.amazonUrl} />
            <Link to="/contact" className="font-medium text-primary hover:neon-text">
              or spec a custom version →
            </Link>
          </div>

          <p className="mt-6 rounded-2xl border border-border bg-card/40 p-4 text-sm text-muted-foreground backdrop-blur">
            🚚 Bulk and case orders ship flat and ready to fold. Running an event?{' '}
            <Link to="/contact" className="font-medium text-primary hover:neon-text">
              Get a quote
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  )
}

export default function Contact() {
  // Static site (no backend yet): the form opens the visitor's email client.
  // Swap for a form service (Formspree, etc.) when you want automatic lead capture.
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '')
    const theme = String(data.get('theme') || '')
    const qty = String(data.get('qty') || '')
    const message = String(data.get('message') || '')
    const body = encodeURIComponent(
      `Name: ${name}\nTheme idea: ${theme}\nQuantity: ${qty}\n\n${message}`,
    )
    const subject = encodeURIComponent(`Custom plane request — ${theme || 'new inquiry'}`)
    window.location.href = `mailto:hello@kevinpaperairplanes.com?subject=${subject}&body=${body}`
  }

  return (
    <section className="relative">
      <div className="relative overflow-hidden">
        <div className="glow-orb glow-orb-primary right-1/4 top-0 h-[360px] w-[360px] -translate-y-1/2" />
        <div className="cyber-grid pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative z-10 mx-auto max-w-2xl px-5 pt-16 pb-4">
          <div className="font-mono text-xs uppercase tracking-[0.25em] text-primary/80">Request</div>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
            Let&apos;s build your plane
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">
            Tell us your theme and how many you need. We&apos;ll reply with a mockup and a quote.
            Cases and bulk orders welcome.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-5">
        <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-3xl border border-border bg-card/40 p-6 backdrop-blur-xl">
          <Field label="Your name" name="name" placeholder="Jordan" required />
          <Field label="Theme idea" name="theme" placeholder="Golden retriever, Brazil flag, Falcons…" required />
          <Field label="How many?" name="qty" placeholder="e.g. a case of 50 for a birthday" />
          <label className="block">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">Anything else?</span>
            <textarea
              name="message"
              rows={4}
              placeholder="Colors, deadline, event details…"
              className="mt-1.5 w-full rounded-lg border border-border bg-background/60 px-4 py-3 text-foreground outline-none transition placeholder:text-muted-foreground/50 focus:border-primary/60 focus:neon-glow"
            />
          </label>
          <button
            type="submit"
            className="rounded-lg border border-primary/50 bg-primary/10 px-8 py-3 font-semibold text-primary transition hover:-translate-y-0.5 hover:neon-glow"
          >
            Transmit request
          </button>
        </form>

        <p className="mt-6 text-sm text-muted-foreground">
          Prefer email? Reach us at{' '}
          <a href="mailto:hello@kevinpaperairplanes.com" className="font-medium text-primary hover:neon-text">
            hello@kevinpaperairplanes.com
          </a>
          .
        </p>
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  placeholder,
  required,
}: {
  label: string
  name: string
  placeholder?: string
  required?: boolean
}) {
  return (
    <label className="block">
      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
      <input
        name={name}
        placeholder={placeholder}
        required={required}
        className="mt-1.5 w-full rounded-lg border border-border bg-background/60 px-4 py-3 text-foreground outline-none transition placeholder:text-muted-foreground/50 focus:border-primary/60 focus:neon-glow"
      />
    </label>
  )
}

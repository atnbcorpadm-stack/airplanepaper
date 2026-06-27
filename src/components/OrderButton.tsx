type Props = {
  amazonUrl?: string
  className?: string
}

// "Order on Amazon" when a listing exists, otherwise a disabled "Coming soon".
// Set amazonUrl in designs.ts to go live.
export default function OrderButton({ amazonUrl, className = '' }: Props) {
  if (!amazonUrl) {
    return (
      <span
        className={`inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-border bg-white/5 px-6 py-3 font-medium text-muted-foreground ${className}`}
      >
        🛒 Coming soon to Amazon
      </span>
    )
  }

  return (
    <a
      href={amazonUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 rounded-lg border border-primary/50 bg-primary/10 px-6 py-3 font-semibold text-primary transition hover:-translate-y-0.5 hover:neon-glow ${className}`}
    >
      🛒 Order on Amazon
    </a>
  )
}

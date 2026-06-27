import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="relative mt-28 border-t border-border/60 bg-card/30 backdrop-blur-xl">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:grid-cols-2 md:grid-cols-4">
        <div className="sm:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg border border-primary/40 bg-card/90 text-primary">
              ✈
            </span>
            <span className="text-base font-bold">Kevin&apos;s Paper Airplanes</span>
          </div>
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">
            Precision-engineered, custom-themed paper aircraft. Designed to fly. Built to turn heads.
          </p>
        </div>

        <div>
          <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">Explore</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/designs" className="hover:text-primary">Designs</Link></li>
            <li><Link to="/how-it-works" className="hover:text-primary">How it works</Link></li>
            <li><Link to="/about" className="hover:text-primary">About Kevin</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">Contact</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/contact" className="hover:text-primary">Get in touch</Link></li>
            <li>
              <a href="mailto:hello@kevinpaperairplanes.com" className="hover:text-primary">
                hello@kevinpaperairplanes.com
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60 py-5 text-center font-mono text-xs text-muted-foreground/50">
        © {new Date().getFullYear()} KEVIN&apos;S PAPER AIRPLANES · KEVINPAPERAIRPLANES.COM
      </div>
    </footer>
  )
}

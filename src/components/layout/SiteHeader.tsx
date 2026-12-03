import { ArrowUpRight, House, ShieldCheck } from 'lucide-react'

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#" aria-label="Homewise home">
          <span className="brand-icon">
            <House size={18} strokeWidth={2.5} />
          </span>
          <span>
            homewise<span className="brand-period">.</span>
          </span>
        </a>
        <div className="header-right">
          <span>
            <ShieldCheck size={15} /> Made for Australian home buyers
          </span>
          <a href="#how-it-works">
            How it works <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </header>
  )
}

import { House } from 'lucide-react'

export function PageIntro() {
  return (
    <>
      <div className="breadcrumb">
        <span>TOOLS & CALCULATORS</span>
        <span>/</span>
        <span>HOME LOAN REPAYMENTS</span>
      </div>
      <section className="intro">
        <div>
          <div className="intro-tag">
            <span /> PLAN WITH CONFIDENCE
          </div>
          <h1>
            A clearer path to <em>home.</em>
          </h1>
          <p>
            Get a feel for your home loan repayments and make your next move
            with confidence.
          </p>
        </div>
        <div className="intro-decoration" aria-hidden="true">
          <div className="deco-circle">
            <House size={37} strokeWidth={1.2} />
          </div>
          <span className="deco-spark">✳</span>
        </div>
      </section>
    </>
  )
}

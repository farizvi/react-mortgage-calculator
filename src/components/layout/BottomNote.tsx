import { ArrowLeftRight, ArrowRight } from 'lucide-react'

export function BottomNote() {
  return (
    <section id="how-it-works" className="bottom-note">
      <div>
        <span className="bottom-icon">
          <ArrowLeftRight size={18} />
        </span>
        <div>
          <h2>A little clarity goes a long way.</h2>
          <p>
            Change your numbers, compare the possibilities, and find a starting
            point that feels right.
          </p>
        </div>
      </div>
      <a
        href="#top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        Back to calculator <ArrowRight size={15} />
      </a>
    </section>
  )
}

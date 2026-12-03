import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react'
import type { LoanForm } from '../../schemas/loanSchema'
import { calculatePriceSensitivity, money } from '../../utils/mortgageMath'

export function SensitivityCard({
  values,
  monthly,
}: {
  values: LoanForm
  monthly: number
}) {
  return (
    <div className="result-card sensitivity">
      <div className="card-heading">
        <div>
          <p className="eyebrow">EXPLORE THE POSSIBILITIES</p>
          <h2>What if the price changes?</h2>
        </div>
        <span className="icon-tile">
          <Sparkles size={17} />
        </span>
      </div>
      <p className="card-subtitle">
        See the impact on your monthly repayments.
      </p>
      <div className="sensitivity-grid">
        {[-50_000, 0, 50_000].map((delta) => {
          const estimate = calculatePriceSensitivity(values, delta)
          return (
            <div
              key={delta}
              className={`sensitivity-cell ${delta === 0 ? 'base' : ''}`}
            >
              <span>
                {delta === 0 ? 'BASE PRICE' : delta < 0 ? '− $50K' : '+ $50K'}
              </span>
              <strong>{estimate === null ? '—' : money(estimate)}</strong>
              <small>
                {delta === 0 ? (
                  'per month'
                ) : estimate === null ? (
                  'Unavailable'
                ) : (
                  <>
                    {delta < 0 ? (
                      <ArrowDownRight size={12} />
                    ) : (
                      <ArrowUpRight size={12} />
                    )}
                    {money(Math.abs(estimate - monthly))} / mo
                  </>
                )}
              </small>
            </div>
          )
        })}
      </div>
      <p className="tiny-note">
        Assumes the same cash savings, rate and term
        {values.autoDuty ? ', with duty re-estimated' : ''}.
      </p>
    </div>
  )
}

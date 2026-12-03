import { Sparkles } from 'lucide-react'
import type { LoanForm } from '../../schemas/loanSchema'
import type { LoanResult } from '../../utils/mortgageMath'
import { money } from '../../utils/mortgageMath'

export function RepaymentCard({
  values,
  result,
}: {
  values: LoanForm
  result: LoanResult
}) {
  return (
    <div className="summary-card">
      <div className="summary-topline">
        <span className="eyebrow light">
          <span className="live-dot" /> YOUR REPAYMENT ESTIMATE
        </span>
        <Sparkles size={18} aria-hidden="true" />
      </div>
      <p className="summary-label">Monthly repayment</p>
      <div className="hero-amount">
        {money(result.monthly, 2)}
        <span> / month</span>
      </div>
      <div className="summary-divider" />
      <div className="fortnight-row">
        <div>
          <p className="summary-label">Fortnightly repayment</p>
          <p className="fortnight-amount">
            {money(result.fortnightly, 2)} <span>/ fortnight</span>
          </p>
        </div>
        <span className="summary-pill">
          {values.fortnightlyMethod === 'standard'
            ? 'STANDARD BANK'
            : 'TRUE FORTNIGHTLY'}
        </span>
      </div>
      <p className="summary-note">
        {values.fortnightlyMethod === 'standard'
          ? 'Monthly repayment ÷ 2 means 13 monthly-equivalent payments a year, which can save interest.'
          : 'Calculated over 26 payments per year using a fortnightly interest rate.'}
      </p>
    </div>
  )
}

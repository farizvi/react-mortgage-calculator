import { CircleAlert } from 'lucide-react'
import type { LoanForm } from '../../schemas/loanSchema'
import type { LoanResult } from '../../utils/mortgageMath'
import { money } from '../../utils/mortgageMath'

export function SnapshotCard({
  values,
  result,
}: {
  values: LoanForm
  result: LoanResult
}) {
  const insufficient =
    values.cashDeposit <
    (values.propertyPrice * values.minimumDepositPercent) / 100 +
      values.upfrontCosts
  const lvrClass =
    result.lvr <= 80 ? 'good' : result.lvr <= 90 ? 'medium' : 'high'
  return (
    <div className="result-card snapshot">
      <div className="card-heading">
        <div>
          <p className="eyebrow">THE BIG PICTURE</p>
          <h2>Your loan snapshot</h2>
        </div>
        <span className={`lvr-badge ${lvrClass}`}>
          {result.lvr.toFixed(2)}% LVR
        </span>
      </div>
      <div className="snapshot-rows">
        <div>
          <span>Property price</span>
          <strong>{money(values.propertyPrice)}</strong>
        </div>
        <div>
          <span>
            Net deposit{' '}
            <small>after {values.deductCosts ? 'costs' : 'no costs'}</small>
          </span>
          <strong>{money(result.netDeposit)}</strong>
        </div>
        <div className="snapshot-total">
          <span>Estimated loan amount</span>
          <strong>{money(result.principal)}</strong>
        </div>
      </div>
      {result.lvr > 80 && (
        <div className="notice">
          <CircleAlert size={18} aria-hidden="true" />
          <p>
            <strong>A note on LMI</strong>
            <br />
            With an LVR above 80%, lenders mortgage insurance may apply unless
            you’re eligible for the Australian Government 5% Deposit Guarantee.
            Eligibility conditions apply.
          </p>
        </div>
      )}
      {insufficient && (
        <div className="notice warning">
          <CircleAlert size={18} aria-hidden="true" />
          <p>
            Your available cash is below your {values.minimumDepositPercent}%
            deposit target plus upfront costs.
          </p>
        </div>
      )}
    </div>
  )
}

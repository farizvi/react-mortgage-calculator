import { ChevronDown } from 'lucide-react'
import type { LoanForm } from '../../schemas/loanSchema'
import type { LoanResult } from '../../utils/mortgageMath'
import { money } from '../../utils/mortgageMath'

export function CostBreakdownCard({
  values,
  result,
}: {
  values: LoanForm
  result: LoanResult
}) {
  const principalShare = (result.principal / result.totalCost) * 100
  return (
    <div className="result-card cost-card">
      <div className="card-heading">
        <div>
          <p className="eyebrow">OVER THE LOAN TERM</p>
          <h2>Where your money goes</h2>
        </div>
      </div>
      <p className="card-subtitle">
        Based on monthly repayments over {values.loanTermYears} years.
      </p>
      <div
        className="cost-bar"
        aria-label={`Principal ${principalShare.toFixed(1)}%, interest ${(100 - principalShare).toFixed(1)}%`}
      >
        <span style={{ width: `${principalShare}%` }} />
        <span />
      </div>
      <div className="cost-legend">
        <div>
          <span className="legend-dot principal-dot" />
          Principal <strong>{money(result.principal)}</strong>
        </div>
        <div>
          <span className="legend-dot interest-dot" />
          Total interest <strong>{money(result.totalInterest)}</strong>
        </div>
      </div>
      <div className="total-cost">
        <span>Total cost of loan</span>
        <strong>{money(result.totalCost)}</strong>
      </div>
      {values.repaymentType === 'interestOnly' && (
        <p className="tiny-note">
          Interest-only payments do not reduce the principal. Total cost
          includes the full principal due at the end of the term.
        </p>
      )}
      <details className="amortisation">
        <summary>
          View yearly balance <ChevronDown size={16} />
        </summary>
        <p className="tiny-note">
          Monthly schedule; equity assumes the property value stays the same.
          Interest shown is for each year.
        </p>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Year</th>
                <th>Balance</th>
                <th>Interest paid</th>
                <th>Equity</th>
              </tr>
            </thead>
            <tbody>
              {result.years.map((year) => (
                <tr key={year.year}>
                  <td>{year.year}</td>
                  <td>{money(year.balance)}</td>
                  <td>{money(year.interest)}</td>
                  <td>{money(year.equity)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  )
}

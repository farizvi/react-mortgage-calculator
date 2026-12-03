import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronDown,
  CircleAlert,
  Info,
  Sparkles,
} from 'lucide-react'
import type { LoanForm } from '../schemas/loanSchema'
import { calculateLoan, money, nswDuty } from '../utils/mortgageMath'

export function Summary({ values }: { values: LoanForm }) {
  const result = calculateLoan(values)
  const insufficient =
    values.cashDeposit <
    (values.propertyPrice * values.minimumDepositPercent) / 100 +
      values.upfrontCosts
  const principalShare = (result.principal / result.totalCost) * 100
  const lvrClass =
    result.lvr <= 80 ? 'good' : result.lvr <= 90 ? 'medium' : 'high'

  return (
    <aside className="summary-column">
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
              you’re eligible for the Australian Government 5% Deposit
              Guarantee. Eligibility conditions apply.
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
            const price = values.propertyPrice + delta
            const costs = values.autoDuty
              ? nswDuty(price, values.firstHomeBuyer)
              : values.upfrontCosts
            const netDeposit =
              values.cashDeposit - (values.deductCosts ? costs : 0)
            const valid =
              price >= 50_000 &&
              price <= 20_000_000 &&
              netDeposit >= 0 &&
              netDeposit < price
            const estimate = valid
              ? calculateLoan({
                  ...values,
                  propertyPrice: price,
                  upfrontCosts: costs,
                }).monthly
              : null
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
                      {money(Math.abs(estimate - result.monthly))} / mo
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
      <div className="disclaimer">
        <Info size={15} />
        <p>
          Just an estimate, not financial advice. Actual repayments, fees and
          lending criteria vary by lender.
        </p>
      </div>
    </aside>
  )
}

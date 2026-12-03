import {
  ArrowDown,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  BadgeDollarSign,
  Calculator,
  ChevronDown,
  CircleHelp,
  House,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react'
import { NumberField, SelectField, Toggle } from './components/Fields'
import { Summary } from './components/Summary'
import { useLoanCalculator } from './hooks/useLoanCalculator'
import { money } from './utils/mortgageMath'

function App() {
  const { form, values, validValues, update, reset, storageWarning } =
    useLoanCalculator()
  const errors = form.formState.errors
  return (
    <div className="app-shell">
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
      <main className="page-wrap">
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
        <div className="workspace">
          <section className="input-column" aria-label="Loan details">
            <div className="section-title">
              <div>
                <p className="eyebrow">LET'S START WITH THE DETAILS</p>
                <h2>Make it yours</h2>
                <p>Adjust the numbers to suit your situation.</p>
              </div>
              <button className="reset-button" type="button" onClick={reset}>
                <RotateCcw size={14} /> Reset
              </button>
            </div>
            <div className="form-card">
              <div className="form-section">
                <div className="form-section-heading">
                  <span className="section-icon">
                    <House size={18} />
                  </span>
                  <div>
                    <h3>Property & deposit</h3>
                    <p>First, tell us about your plans.</p>
                  </div>
                  <span className="step-number">01</span>
                </div>
                <div
                  className="mode-tabs"
                  role="group"
                  aria-label="Calculation mode"
                >
                  <button
                    type="button"
                    className={values.mode === 'price' ? 'active' : ''}
                    aria-pressed={values.mode === 'price'}
                    onClick={() => update('mode', 'price')}
                  >
                    I know my property price
                  </button>
                  <button
                    type="button"
                    className={values.mode === 'approved' ? 'active' : ''}
                    aria-pressed={values.mode === 'approved'}
                    onClick={() => update('mode', 'approved')}
                  >
                    I have a loan limit
                  </button>
                </div>
                {values.mode === 'price' ? (
                  <>
                    <NumberField
                      id="property-price"
                      label="Property price"
                      prefix="$"
                      value={values.propertyPrice}
                      onChange={(v) => update('propertyPrice', v)}
                      error={errors.propertyPrice?.message}
                    />
                    <div className="slider-block">
                      <input
                        aria-label="Property price slider"
                        type="range"
                        min="100000"
                        max="5000000"
                        step="1"
                        value={Math.max(
                          100000,
                          Math.min(5000000, values.propertyPrice || 100000),
                        )}
                        onChange={(e) =>
                          update('propertyPrice', Number(e.target.value))
                        }
                      />
                      <div className="range-labels">
                        <span>$100k</span>
                        <span>$5m</span>
                      </div>
                    </div>
                    <div className="preset-row">
                      <span>Quick adjust</span>
                      <button
                        type="button"
                        onClick={() =>
                          update(
                            'propertyPrice',
                            Math.max(50_000, values.propertyPrice - 50_000),
                          )
                        }
                      >
                        − $50k
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          update(
                            'propertyPrice',
                            Math.min(20_000_000, values.propertyPrice + 50_000),
                          )
                        }
                      >
                        + $50k
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <NumberField
                      id="approved-loan"
                      label="Approved loan limit"
                      prefix="$"
                      value={values.approvedLoan}
                      onChange={(v) => update('approvedLoan', v)}
                      error={errors.approvedLoan?.message}
                    />
                    <div className="derived-price">
                      <span>Maximum property price</span>
                      <strong>
                        {Number.isFinite(values.propertyPrice)
                          ? money(values.propertyPrice, 2)
                          : '—'}
                      </strong>
                    </div>
                    {errors.propertyPrice && (
                      <p className="field-error">
                        {errors.propertyPrice.message}
                      </p>
                    )}
                  </>
                )}
                <div className="two-fields deposit-fields">
                  <NumberField
                    id="cash-deposit"
                    label={
                      values.mode === 'price'
                        ? 'Total cash savings'
                        : 'Cash required'
                    }
                    prefix="$"
                    value={values.cashDeposit}
                    onChange={(v) => update('cashDeposit', v)}
                    disabled={values.mode === 'approved'}
                    error={errors.cashDeposit?.message}
                  />
                  <NumberField
                    id="deposit-percent"
                    label={
                      values.mode === 'price'
                        ? 'Cash as % of price'
                        : 'Property deposit'
                    }
                    suffix="%"
                    value={values.depositPercent}
                    onChange={(v) => update('depositPercent', v)}
                    error={errors.depositPercent?.message}
                  />
                </div>
                <p className="helper-text">
                  <CircleHelp size={14} />{' '}
                  {values.mode === 'price'
                    ? 'Cash savings include any funds used for upfront costs.'
                    : 'Deposit % is the portion of the property price not covered by the loan.'}
                </p>
                <NumberField
                  id="minimum-deposit"
                  label="Minimum deposit target"
                  suffix="%"
                  value={values.minimumDepositPercent}
                  onChange={(v) => update('minimumDepositPercent', v)}
                  hint="Used to check if your savings cover your target and costs."
                  error={errors.minimumDepositPercent?.message}
                />
              </div>
              <div className="form-section">
                <div className="form-section-heading">
                  <span className="section-icon">
                    <BadgeDollarSign size={18} />
                  </span>
                  <div>
                    <h3>Upfront costs</h3>
                    <p>Plan for the little extras, too.</p>
                  </div>
                  <span className="step-number">02</span>
                </div>
                <NumberField
                  id="upfront-costs"
                  label="Estimated upfront costs"
                  prefix="$"
                  value={values.upfrontCosts}
                  onChange={(v) => update('upfrontCosts', v)}
                  disabled={values.autoDuty}
                  error={errors.upfrontCosts?.message}
                />
                <details className="cost-details">
                  <summary>
                    Upfront costs breakdown <ChevronDown size={16} />
                  </summary>
                  <div className="cost-details-body">
                    <Toggle
                      id="auto-duty"
                      label="Auto-estimate NSW stamp duty"
                      description="Replaces upfront costs with estimated transfer duty only."
                      checked={values.autoDuty}
                      onChange={(v) => update('autoDuty', v)}
                    />
                    <Toggle
                      id="first-home"
                      label="First home buyer (NSW)"
                      description="Apply the eligible home buyer concession to estimated duty."
                      checked={values.firstHomeBuyer}
                      onChange={(v) => update('firstHomeBuyer', v)}
                    />
                    <p className="tiny-note">
                      2026–27 residential rates; assumes purchase price equals
                      dutiable value and full scheme eligibility. Other fees,
                      surcharges and vacant land are not included.{' '}
                      <a
                        href="https://www.revenue.nsw.gov.au/taxes-duties-levies-royalties/transfer-duty/understanding-transfer-duty/calculate-transfer-duty"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Revenue NSW rates <ArrowUpRight size={11} />
                      </a>
                    </p>
                  </div>
                </details>
                <Toggle
                  id="deduct-costs"
                  label="Deduct costs from available cash"
                  description="Use what's left of your savings as your deposit."
                  checked={values.deductCosts}
                  onChange={(v) => update('deductCosts', v)}
                />
              </div>
              <div className="form-section last">
                <div className="form-section-heading">
                  <span className="section-icon">
                    <SlidersHorizontal size={18} />
                  </span>
                  <div>
                    <h3>Loan details</h3>
                    <p>Fine-tune your repayment estimate.</p>
                  </div>
                  <span className="step-number">03</span>
                </div>
                <div className="two-fields">
                  <div>
                    <NumberField
                      id="interest-rate"
                      label="Interest rate"
                      suffix="% p.a."
                      value={values.interestRate}
                      onChange={(v) => update('interestRate', v)}
                      error={errors.interestRate?.message}
                    />
                    <div className="slider-block rate-slider">
                      <input
                        aria-label="Interest rate slider"
                        type="range"
                        min="0.1"
                        max="15"
                        step="0.05"
                        value={Math.max(
                          0.1,
                          Math.min(15, values.interestRate || 0.1),
                        )}
                        onChange={(e) =>
                          update('interestRate', Number(e.target.value))
                        }
                      />
                      <div className="range-labels">
                        <span>0.1%</span>
                        <span>15%</span>
                      </div>
                    </div>
                  </div>
                  <NumberField
                    id="loan-term"
                    label="Loan term"
                    suffix="years"
                    value={values.loanTermYears}
                    onChange={(v) => update('loanTermYears', v)}
                    error={errors.loanTermYears?.message}
                  />
                </div>
                <div className="two-fields select-fields">
                  <SelectField
                    id="repayment-type"
                    label="Repayment type"
                    value={values.repaymentType}
                    onChange={(v) =>
                      update(
                        'repaymentType',
                        v === 'interestOnly'
                          ? 'interestOnly'
                          : 'principalInterest',
                      )
                    }
                  >
                    <option value="principalInterest">
                      Principal & interest
                    </option>
                    <option value="interestOnly">Interest only</option>
                  </SelectField>
                  <SelectField
                    id="fortnightly-method"
                    label="Fortnightly method"
                    value={values.fortnightlyMethod}
                    onChange={(v) =>
                      update(
                        'fortnightlyMethod',
                        v === 'true' ? 'true' : 'standard',
                      )
                    }
                  >
                    <option value="standard">
                      Standard bank (monthly ÷ 2)
                    </option>
                    <option value="true">True fortnightly (26 / year)</option>
                  </SelectField>
                </div>
              </div>
            </div>
            <div className="under-form">
              <ShieldCheck size={16} />
              <span>
                {storageWarning ||
                  'Your numbers stay on this device. No personal details needed.'}
              </span>
            </div>
          </section>
          {validValues ? (
            <Summary values={validValues} />
          ) : (
            <aside className="summary-column">
              <div className="empty-summary">
                <Calculator size={27} />
                <h2>Let's check those numbers</h2>
                <p>
                  Update the highlighted fields to see your repayment estimate.
                </p>
                <ArrowDown size={16} />
              </div>
            </aside>
          )}
        </div>
        <section id="how-it-works" className="bottom-note">
          <div>
            <span className="bottom-icon">
              <ArrowLeftRight size={18} />
            </span>
            <div>
              <h2>A little clarity goes a long way.</h2>
              <p>
                Change your numbers, compare the possibilities, and find a
                starting point that feels right.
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
      </main>
      <footer>
        <div>
          <a className="footer-brand" href="#">
            homewise<span>.</span>
          </a>
          <p>Helping you feel at home with your home loan.</p>
        </div>
        <span>Made for brighter beginnings in Australia ✳</span>
      </footer>
    </div>
  )
}

export default App

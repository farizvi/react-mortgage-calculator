import { SlidersHorizontal } from 'lucide-react'
import { NumberField, SelectField } from '../Fields'
import type { LoanSectionProps } from './loanFormTypes'

export function LoanDetailsSection({
  values,
  update,
  errors,
}: LoanSectionProps) {
  return (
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
              value={Math.max(0.1, Math.min(15, values.interestRate || 0.1))}
              onChange={(e) => update('interestRate', Number(e.target.value))}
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
              v === 'interestOnly' ? 'interestOnly' : 'principalInterest',
            )
          }
        >
          <option value="principalInterest">Principal & interest</option>
          <option value="interestOnly">Interest only</option>
        </SelectField>
        <SelectField
          id="fortnightly-method"
          label="Fortnightly method"
          value={values.fortnightlyMethod}
          onChange={(v) =>
            update('fortnightlyMethod', v === 'true' ? 'true' : 'standard')
          }
        >
          <option value="standard">Standard bank (monthly ÷ 2)</option>
          <option value="true">True fortnightly (26 / year)</option>
        </SelectField>
      </div>
    </div>
  )
}

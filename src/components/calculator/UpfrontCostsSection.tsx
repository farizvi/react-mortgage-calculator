import { ArrowUpRight, BadgeDollarSign, ChevronDown } from 'lucide-react'
import { NumberField, Toggle } from '../Fields'
import type { LoanSectionProps } from './loanFormTypes'

export function UpfrontCostsSection({
  values,
  update,
  errors,
}: LoanSectionProps) {
  return (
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
            2026–27 residential rates; assumes purchase price equals dutiable
            value and full scheme eligibility. Other fees, surcharges and vacant
            land are not included.{' '}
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
  )
}

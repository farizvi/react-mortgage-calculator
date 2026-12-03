import { CircleHelp, House } from 'lucide-react'
import { NumberField } from '../Fields'
import { money } from '../../utils/mortgageMath'
import { MAX_PROPERTY_PRICE, MIN_PROPERTY_PRICE } from '../../utils/loanLimits'
import type { LoanSectionProps } from './loanFormTypes'

export function PropertyDepositSection({
  values,
  update,
  errors,
}: LoanSectionProps) {
  return (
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
      <div className="mode-tabs" role="group" aria-label="Calculation mode">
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
              onChange={(e) => update('propertyPrice', Number(e.target.value))}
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
                  Math.max(MIN_PROPERTY_PRICE, values.propertyPrice - 50_000),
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
                  Math.min(MAX_PROPERTY_PRICE, values.propertyPrice + 50_000),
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
            <p className="field-error">{errors.propertyPrice.message}</p>
          )}
        </>
      )}
      <div className="two-fields deposit-fields">
        <NumberField
          id="cash-deposit"
          label={
            values.mode === 'price' ? 'Total cash savings' : 'Cash required'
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
            values.mode === 'price' ? 'Cash as % of price' : 'Property deposit'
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
  )
}

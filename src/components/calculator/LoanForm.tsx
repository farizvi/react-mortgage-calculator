import { RotateCcw, ShieldCheck } from 'lucide-react'
import { PropertyDepositSection } from './PropertyDepositSection'
import { UpfrontCostsSection } from './UpfrontCostsSection'
import { LoanDetailsSection } from './LoanDetailsSection'
import type { LoanSectionProps } from './loanFormTypes'

type LoanFormProps = LoanSectionProps & {
  reset: () => void
  storageWarning: string
}

export function LoanForm({
  values,
  update,
  errors,
  reset,
  storageWarning,
}: LoanFormProps) {
  const sectionProps = { values, update, errors }
  return (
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
        <PropertyDepositSection {...sectionProps} />
        <UpfrontCostsSection {...sectionProps} />
        <LoanDetailsSection {...sectionProps} />
      </div>
      <div className="under-form">
        <ShieldCheck size={16} />
        <span>
          {storageWarning ||
            'Your numbers stay on this device. No personal details needed.'}
        </span>
      </div>
    </section>
  )
}

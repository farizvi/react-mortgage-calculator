import { ArrowDown, Calculator as CalculatorIcon } from 'lucide-react'
import { useLoanCalculator } from '../../hooks/useLoanCalculator'
import { LoanForm } from './LoanForm'
import { Summary } from '../summary/Summary'

export function Calculator() {
  const { form, values, validValues, update, reset, storageWarning } =
    useLoanCalculator()
  return (
    <div className="workspace">
      <LoanForm
        values={values}
        update={update}
        errors={form.formState.errors}
        reset={reset}
        storageWarning={storageWarning}
      />
      {validValues ? (
        <Summary values={validValues} />
      ) : (
        <aside className="summary-column">
          <div className="empty-summary">
            <CalculatorIcon size={27} />
            <h2>Let's check those numbers</h2>
            <p>Update the highlighted fields to see your repayment estimate.</p>
            <ArrowDown size={16} />
          </div>
        </aside>
      )}
    </div>
  )
}

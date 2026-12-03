import { Info } from 'lucide-react'
import type { LoanForm } from '../../schemas/loanSchema'
import { calculateLoan } from '../../utils/mortgageMath'
import { RepaymentCard } from './RepaymentCard'
import { SnapshotCard } from './SnapshotCard'
import { SensitivityCard } from './SensitivityCard'
import { CostBreakdownCard } from './CostBreakdownCard'

export function Summary({ values }: { values: LoanForm }) {
  const result = calculateLoan(values)
  return (
    <aside className="summary-column">
      <RepaymentCard values={values} result={result} />
      <SnapshotCard values={values} result={result} />
      <SensitivityCard values={values} monthly={result.monthly} />
      <CostBreakdownCard values={values} result={result} />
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

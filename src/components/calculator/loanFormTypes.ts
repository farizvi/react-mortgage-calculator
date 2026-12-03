import type { FieldErrors } from 'react-hook-form'
import type { LoanForm } from '../../schemas/loanSchema'

export type LoanSectionProps = {
  values: LoanForm
  update: <K extends keyof LoanForm>(key: K, value: LoanForm[K]) => void
  errors: FieldErrors<LoanForm>
}

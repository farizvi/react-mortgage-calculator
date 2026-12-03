import { useEffect, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { defaultLoan, loanSchema, type LoanForm } from '../schemas/loanSchema'
import { nswDuty } from '../utils/mortgageMath'

const storageKey = 'homewise-loan-v1'

function initialValues(): { data: LoanForm; warning: string } {
  try {
    const stored = localStorage.getItem(storageKey)
    if (stored) {
      const parsed = loanSchema.safeParse(JSON.parse(stored))
      if (parsed.success) return { data: parsed.data, warning: '' }
      return {
        data: defaultLoan,
        warning: 'Saved numbers could not be restored; defaults are shown.',
      }
    }
  } catch {
    return {
      data: defaultLoan,
      warning:
        'Saved numbers could not be restored. Your browser storage may be unavailable.',
    }
  }
  return { data: defaultLoan, warning: '' }
}

export function useLoanCalculator() {
  const [initial] = useState(initialValues)
  const [storageWarning, setStorageWarning] = useState(initial.warning)
  const form = useForm<LoanForm>({
    defaultValues: initial.data,
    resolver: zodResolver(loanSchema),
    mode: 'onChange',
  })
  const values = useWatch({ control: form.control }) as LoanForm
  const parsed = loanSchema.safeParse(values)

  useEffect(() => {
    const storedValues = loanSchema.safeParse(values)
    if (!storedValues.success) return
    try {
      localStorage.setItem(storageKey, JSON.stringify(storedValues.data))
    } catch {
      // Storage errors must be shown to the user.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStorageWarning(
        'Your browser could not save these numbers. They may be lost when you leave.',
      )
    }
  }, [values])

  function update<K extends keyof LoanForm>(key: K, value: LoanForm[K]) {
    const next = { ...form.getValues(), [key]: value }
    if (key === 'mode') {
      if (next.mode === 'approved') {
        const netDeposit =
          next.cashDeposit - (next.deductCosts ? next.upfrontCosts : 0)
        next.approvedLoan = next.propertyPrice - netDeposit
        next.depositPercent = (netDeposit / next.propertyPrice) * 100
      } else {
        if (!Number.isFinite(next.approvedLoan) || next.approvedLoan <= 0)
          next.approvedLoan = defaultLoan.approvedLoan
        next.depositPercent = (next.cashDeposit / next.propertyPrice) * 100
      }
    }
    if (next.mode === 'approved') {
      if (
        Number.isFinite(next.approvedLoan) &&
        Number.isFinite(next.depositPercent) &&
        next.depositPercent >= 0 &&
        next.depositPercent < 100
      ) {
        next.propertyPrice = next.approvedLoan / (1 - next.depositPercent / 100)
      }
      if (next.autoDuty && Number.isFinite(next.propertyPrice))
        next.upfrontCosts = nswDuty(next.propertyPrice, next.firstHomeBuyer)
      if (
        Number.isFinite(next.propertyPrice) &&
        Number.isFinite(next.upfrontCosts)
      ) {
        next.cashDeposit =
          next.propertyPrice -
          next.approvedLoan +
          (next.deductCosts ? next.upfrontCosts : 0)
      }
    } else {
      if (next.autoDuty && Number.isFinite(next.propertyPrice))
        next.upfrontCosts = nswDuty(next.propertyPrice, next.firstHomeBuyer)
      if (key === 'depositPercent')
        next.cashDeposit = (next.propertyPrice * next.depositPercent) / 100
      if (key === 'cashDeposit' || key === 'propertyPrice' || key === 'mode')
        next.depositPercent = (next.cashDeposit / next.propertyPrice) * 100
    }
    for (const field of Object.keys(next) as (keyof LoanForm)[]) {
      if (!Object.is(next[field], form.getValues(field))) {
        form.setValue(field, next[field], { shouldDirty: true })
      }
    }
    void form.trigger()
  }

  function reset() {
    form.reset(defaultLoan)
  }

  return {
    form,
    values,
    validValues: parsed.success ? parsed.data : null,
    update,
    reset,
    storageWarning,
  }
}

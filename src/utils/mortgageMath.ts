import type { LoanForm } from '../schemas/loanSchema'
import { MAX_PROPERTY_PRICE, MIN_PROPERTY_PRICE } from './loanLimits'

export const money = (value: number, decimals = 0) =>
  new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)

export function payment(
  principal: number,
  annualRate: number,
  years: number,
  periods: number,
  interestOnly = false,
): number {
  const rate = annualRate / 100 / periods
  if (interestOnly) return principal * rate
  if (rate === 0) return principal / (years * periods)
  return (principal * rate) / (1 - Math.pow(1 + rate, -years * periods))
}

// 2026–27 NSW residential duty rates; the concession assumes a wholly eligible home purchase.
export function nswDuty(price: number, firstHomeBuyer: boolean): number {
  if (firstHomeBuyer && price <= 800_000) return 0
  if (firstHomeBuyer && price < 1_000_000) return (price - 800_000) * 0.195935
  if (price > 3_870_000) return 194_137 + (price - 3_870_000) * 0.07
  if (price > 1_290_000) return 52_237 + (price - 1_290_000) * 0.055
  if (price > 387_000) return 11_602 + (price - 387_000) * 0.045
  if (price > 103_000) return 1_662 + (price - 103_000) * 0.035
  if (price > 38_000) return 525 + (price - 38_000) * 0.0175
  if (price > 18_000) return 225 + (price - 18_000) * 0.015
  return Math.max(20, price * 0.0125)
}

export interface YearSummary {
  year: number
  balance: number
  interest: number
  equity: number
}

export function calculateLoan(values: LoanForm) {
  const netDeposit =
    values.cashDeposit - (values.deductCosts ? values.upfrontCosts : 0)
  const principal = values.propertyPrice - netDeposit
  const interestOnly = values.repaymentType === 'interestOnly'
  const monthly = payment(
    principal,
    values.interestRate,
    values.loanTermYears,
    12,
    interestOnly,
  )
  const trueFortnightly = payment(
    principal,
    values.interestRate,
    values.loanTermYears,
    26,
    interestOnly,
  )
  const fortnightly =
    values.fortnightlyMethod === 'standard' ? monthly / 2 : trueFortnightly
  const lvr = (principal / values.propertyPrice) * 100
  const totalInterest = interestOnly
    ? monthly * values.loanTermYears * 12
    : monthly * values.loanTermYears * 12 - principal
  const years: YearSummary[] = []
  let balance = principal
  let totalPaidInterest = 0
  const monthlyRate = values.interestRate / 100 / 12
  for (let year = 1; year <= values.loanTermYears; year++) {
    let interest = 0
    for (let month = 0; month < 12; month++) {
      const monthInterest = balance * monthlyRate
      interest += monthInterest
      if (!interestOnly)
        balance = Math.max(0, balance + monthInterest - monthly)
    }

    totalPaidInterest += interest
    years.push({
      year,
      balance,
      interest,
      equity: values.propertyPrice - balance,
    })
  }
  return {
    netDeposit,
    principal,
    monthly,
    trueFortnightly,
    fortnightly,
    lvr,
    totalInterest,
    totalCost: principal + totalInterest,
    years,
    totalPaidInterest,
  }
}

export type LoanResult = ReturnType<typeof calculateLoan>

export function calculatePriceSensitivity(
  values: LoanForm,
  delta: number,
): number | null {
  const price = values.propertyPrice + delta
  const costs = values.autoDuty
    ? nswDuty(price, values.firstHomeBuyer)
    : values.upfrontCosts
  const netDeposit = values.cashDeposit - (values.deductCosts ? costs : 0)
  const valid =
    price >= MIN_PROPERTY_PRICE &&
    price <= MAX_PROPERTY_PRICE &&
    netDeposit >= 0 &&
    netDeposit < price
  if (!valid) return null

  return calculateLoan({
    ...values,
    propertyPrice: price,
    upfrontCosts: costs,
  }).monthly
}

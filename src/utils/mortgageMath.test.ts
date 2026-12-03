import { describe, expect, it } from 'vitest'
import { defaultLoan, loanSchema } from '../schemas/loanSchema'
import {
  calculateLoan,
  calculatePriceSensitivity,
  nswDuty,
  payment,
} from './mortgageMath'

describe('mortgage calculations', () => {
  it('matches the NSW benchmark to the cent', () => {
    const result = calculateLoan(defaultLoan)
    expect(result.netDeposit).toBe(68_000)
    expect(result.principal).toBe(931_000)
    expect(result.lvr.toFixed(2)).toBe('93.19')
    expect(result.monthly.toFixed(2)).toBe('5915.20')
    expect(result.fortnightly.toFixed(2)).toBe('2957.60')
    expect(result.trueFortnightly.toFixed(2)).toBe('2728.81')
    expect(
      calculateLoan({
        ...defaultLoan,
        fortnightlyMethod: 'true',
      }).fortnightly.toFixed(2),
    ).toBe('2728.81')
  })

  it('calculates interest-only payments and retains the balloon balance', () => {
    const result = calculateLoan({
      ...defaultLoan,
      repaymentType: 'interestOnly',
      fortnightlyMethod: 'true',
    })
    expect(result.monthly).toBeCloseTo((931_000 * 0.0655) / 12)
    expect(result.fortnightly).toBeCloseTo((931_000 * 0.0655) / 26)
    expect(result.years.at(-1)?.balance).toBe(931_000)
    expect(result.totalCost).toBeCloseTo(931_000 + result.monthly * 360)
  })

  it('amortises the principal over the term', () => {
    const result = calculateLoan(defaultLoan)
    expect(result.years).toHaveLength(30)
    expect(result.years[0].balance).toBeLessThan(result.principal)
    expect(result.years.at(-1)?.balance).toBeCloseTo(0, 5)
    expect(result.totalPaidInterest).toBeCloseTo(result.totalInterest, 5)
    expect(payment(120_000, 0, 10, 12)).toBe(1_000)
  })

  it('estimates 2026–27 NSW residential duty and the first-home concession', () => {
    expect(nswDuty(999_000, false)).toBe(39_142)
    expect(nswDuty(800_000, true)).toBe(0)
    expect(nswDuty(850_000, true)).toBe(9_796.75)
    expect(nswDuty(1_000_000, true)).toBe(39_187)
    expect(nswDuty(4_000_000, false)).toBe(203_237)
  })

  it('calculates price sensitivity using the appropriate upfront costs', () => {
    expect(calculatePriceSensitivity(defaultLoan, 0)).toBeCloseTo(5915.2, 2)

    const automatic = {
      ...defaultLoan,
      propertyPrice: 799_000,
      autoDuty: true,
      firstHomeBuyer: true,
    }
    const price = 849_000
    const duty = 49_000 * 0.195935
    expect(calculatePriceSensitivity(automatic, 50_000)).toBeCloseTo(
      payment(price - automatic.cashDeposit + duty, 6.55, 30, 12),
    )
    expect(
      calculatePriceSensitivity({ ...automatic, deductCosts: false }, 50_000),
    ).toBeCloseTo(payment(price - automatic.cashDeposit, 6.55, 30, 12))
  })

  it('rejects sensitivity scenarios outside price and net deposit limits', () => {
    const low = {
      ...defaultLoan,
      propertyPrice: 50_000,
      cashDeposit: 10_000,
      upfrontCosts: 0,
    }
    expect(calculatePriceSensitivity(low, 0)).not.toBeNull()
    expect(calculatePriceSensitivity(low, -1)).toBeNull()
    expect(
      calculatePriceSensitivity({ ...low, propertyPrice: 20_000_000 }, 0),
    ).not.toBeNull()
    expect(
      calculatePriceSensitivity({ ...low, propertyPrice: 20_000_000 }, 1),
    ).toBeNull()
    expect(
      calculatePriceSensitivity({ ...low, cashDeposit: 50_000 }, 0),
    ).toBeNull()
    expect(
      calculatePriceSensitivity({ ...low, upfrontCosts: 10_001 }, 0),
    ).toBeNull()
    expect(calculatePriceSensitivity(low, Number.NaN)).toBeNull()
  })

  it('rejects cash shortfalls, zero principal and out-of-range values', () => {
    expect(
      loanSchema.safeParse({ ...defaultLoan, cashDeposit: 41_999 }).success,
    ).toBe(false)
    expect(
      loanSchema.safeParse({ ...defaultLoan, cashDeposit: 1_041_000 }).success,
    ).toBe(false)
    expect(
      loanSchema.safeParse({ ...defaultLoan, interestRate: 0 }).success,
    ).toBe(false)
    expect(
      loanSchema.safeParse({ ...defaultLoan, loanTermYears: 30.5 }).success,
    ).toBe(false)
    expect(
      loanSchema.safeParse({
        ...defaultLoan,
        deductCosts: false,
        cashDeposit: 41_999,
      }).success,
    ).toBe(true)
  })
})

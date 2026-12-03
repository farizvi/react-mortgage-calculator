import { z } from 'zod'
import { MAX_PROPERTY_PRICE, MIN_PROPERTY_PRICE } from '../utils/loanLimits'

export const loanSchema = z
  .object({
    mode: z.enum(['price', 'approved']),
    propertyPrice: z
      .number({ error: 'Enter a property price.' })
      .min(MIN_PROPERTY_PRICE, 'Property price must be at least $50,000.')
      .max(MAX_PROPERTY_PRICE, 'Property price must be $20,000,000 or less.'),
    approvedLoan: z
      .number({ error: 'Enter an approved loan amount.' })
      .positive('Enter an approved loan amount.'),
    cashDeposit: z
      .number({ error: 'Enter your available cash.' })
      .min(0, 'Cash cannot be negative.'),
    depositPercent: z
      .number({ error: 'Enter a deposit percentage.' })
      .min(0, 'Deposit percentage cannot be negative.')
      .max(99, 'Deposit percentage must be 99% or less.'),
    minimumDepositPercent: z
      .number({ error: 'Enter a minimum deposit target.' })
      .min(0, 'Target cannot be negative.')
      .max(99, 'Target must be 99% or less.'),
    upfrontCosts: z
      .number({ error: 'Enter upfront costs.' })
      .min(0, 'Upfront costs cannot be negative.'),
    deductCosts: z.boolean(),
    autoDuty: z.boolean(),
    firstHomeBuyer: z.boolean(),
    interestRate: z
      .number({ error: 'Enter an interest rate.' })
      .min(0.1, 'Interest rate must be at least 0.1%.')
      .max(25, 'Interest rate must be 25% or less.'),
    loanTermYears: z
      .number({ error: 'Enter a loan term.' })
      .int('Enter a whole number of years.')
      .min(1, 'Loan term must be at least 1 year.')
      .max(30, 'Loan term cannot exceed 30 years.'),
    repaymentType: z.enum(['principalInterest', 'interestOnly']),
    fortnightlyMethod: z.enum(['standard', 'true']),
  })
  .superRefine((values, ctx) => {
    const netDeposit =
      values.cashDeposit - (values.deductCosts ? values.upfrontCosts : 0)
    if (netDeposit < 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['cashDeposit'],
        message: 'Available cash is less than the upfront costs.',
      })
    } else if (netDeposit >= values.propertyPrice) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['cashDeposit'],
        message: 'Your net deposit must be less than the property price.',
      })
    }
  })

export type LoanForm = z.infer<typeof loanSchema>

export const defaultLoan: LoanForm = {
  mode: 'price',
  propertyPrice: 999_000,
  approvedLoan: 931_000,
  cashDeposit: 110_000,
  depositPercent: (110_000 / 999_000) * 100,
  minimumDepositPercent: 5,
  upfrontCosts: 42_000,
  deductCosts: true,
  autoDuty: false,
  firstHomeBuyer: false,
  interestRate: 6.55,
  loanTermYears: 30,
  repaymentType: 'principalInterest',
  fortnightlyMethod: 'standard',
}

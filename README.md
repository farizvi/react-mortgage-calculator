# Homewise home loan calculator

A client-side Australian home loan repayment calculator built with React 19, TypeScript, Vite, React Hook Form, Zod and Tailwind CSS.

## Getting started

Requires Node.js 22.18 or newer on the 22.x line, 24.11 or newer on the 24.x line, or Node.js 26 or newer.

```sh
npm install
npm run dev
```

Run `npm test` for the calculation and calculator interaction tests and `npm run build` for a production build and TypeScript check. Inputs are saved in the browser's local storage when valid; Reset restores the default scenario.

Use `npm run lint` to check ESLint rules and `npm run lint:fix` to apply supported fixes. Run `npm run format` to format the project with Prettier, or `npm run format:check` to verify formatting without changing files. The TypeScript build checks unused names and types; ESLint uses Babel to parse TypeScript because typescript-eslint does not yet support the project's TypeScript version.

## Project structure

`src/App.tsx` composes the page. Layout components live in `src/components/layout`, calculator components in `src/components/calculator`, and the summary and its cards in `src/components/summary`. `src/hooks/useLoanCalculator.ts` owns form state and persistence; validation and defaults live in `src/schemas`, and financial calculations live in `src/utils`.

## Assumptions

- Cash savings are the total available cash. In property-price mode, the cash percentage is the percentage of the property price before costs. In approved-loan mode, the deposit percentage is the portion of the property price not financed by the loan; cash required includes costs when cost deduction is enabled.
- The optional NSW duty estimate replaces the upfront-cost figure with transfer duty only, using the 2026–27 residential thresholds and premium rate. It assumes purchase price is dutiable value, a wholly residential purchase and, when selected, full first-home buyer eligibility. It does not include other fees, foreign purchaser surcharges, vacant land or other exemptions. Confirm current rates and eligibility with [Revenue NSW](https://www.revenue.nsw.gov.au/taxes-duties-levies-royalties/transfer-duty/understanding-transfer-duty/calculate-transfer-duty).
- The yearly balance, total interest and cost breakdown use the monthly repayment schedule, regardless of the selected fortnightly display. A standard fortnightly repayment is half the monthly payment; paying it 26 times annually accelerates repayment, so actual interest and term can differ from the monthly schedule shown.
- Interest-only estimates assume interest-only payments for the entire selected term, with the original principal still due at the end. Property value is held constant for equity estimates. Estimates exclude lender fees, rate changes and other charges and are not financial advice.

// @vitest-environment jsdom
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import App from './App'

beforeEach(() => {
  localStorage.clear()
})

afterEach(() => {
  cleanup()
})

describe('loan calculator interactions', () => {
  it('updates, saves, and resets the property price and repayment', async () => {
    const { unmount } = render(<App />)

    expect(screen.getByText('$5,915.20')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: '+ $50k' }))

    await waitFor(() => {
      expect(
        screen.getByLabelText('Property price').getAttribute('value'),
      ).toBe('1,049,000')
      expect(
        screen.getByText('Estimated loan amount').parentElement?.textContent,
      ).toContain('$981,000')
      expect(
        JSON.parse(localStorage.getItem('homewise-loan-v1')!).propertyPrice,
      ).toBe(1_049_000)
    })

    unmount()
    render(<App />)
    expect(screen.getByLabelText('Property price').getAttribute('value')).toBe(
      '1,049,000',
    )

    fireEvent.click(screen.getByRole('button', { name: /reset/i }))
    await waitFor(() => {
      expect(screen.getByText('$5,915.20')).toBeTruthy()
      expect(
        JSON.parse(localStorage.getItem('homewise-loan-v1')!).propertyPrice,
      ).toBe(999_000)
    })
  })

  it('switches modes and estimates upfront duty', async () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'I have a loan limit' }))
    expect(screen.getByLabelText('Approved loan limit')).toBeTruthy()
    expect(
      screen.getByLabelText('Cash required').hasAttribute('disabled'),
    ).toBe(true)
    expect(screen.getByText('Maximum property price')).toBeTruthy()

    fireEvent.click(screen.getByText('Upfront costs breakdown'))
    fireEvent.click(
      screen.getByRole('switch', { name: 'Auto-estimate NSW stamp duty' }),
    )
    await waitFor(() => {
      const costs = screen.getByLabelText('Estimated upfront costs')
      expect(costs.hasAttribute('disabled')).toBe(true)
      expect(costs.getAttribute('value')).toBe('39,142')
    })
  })

  it('updates sensitivity and the cost breakdown when repayment type changes', async () => {
    render(<App />)

    expect(screen.getByText('BASE PRICE').parentElement?.textContent).toContain(
      '$5,915',
    )
    fireEvent.change(screen.getByLabelText('Repayment type'), {
      target: { value: 'interestOnly' },
    })

    await waitFor(() => {
      expect(screen.getByText('$5,081.71')).toBeTruthy()
      expect(
        screen.getByText('BASE PRICE').parentElement?.textContent,
      ).toContain('$5,082')
      expect(
        screen.getByText(/Interest-only payments do not reduce the principal/),
      ).toBeTruthy()
    })
  })

  it('hides results for invalid inputs and restores them after correction', async () => {
    render(<App />)
    const price = screen.getByLabelText('Property price')
    fireEvent.focus(price)
    fireEvent.change(price, { target: { value: '1000' } })

    await waitFor(() => {
      expect(
        screen.getByText('Property price must be at least $50,000.'),
      ).toBeTruthy()
      expect(screen.getByText("Let's check those numbers")).toBeTruthy()
    })

    fireEvent.change(price, { target: { value: '999000' } })
    await waitFor(() => expect(screen.getByText('$5,915.20')).toBeTruthy())
  })
})

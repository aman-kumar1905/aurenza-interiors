import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import ProjectEstimator from './ProjectEstimator'
import App from '../App'

describe('ProjectEstimator', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  afterEach(() => {
    cleanup()
  })

  it('updates INR and USD investment math when toggling currency and changing carpet area', () => {
    render(<ProjectEstimator />)

    // Default: 2,400 sq.ft, Bespoke (INR ₹3,100/sq.ft => 74.4L midpoint => 65.5L – 83.3L)
    expect(screen.getByTestId('area-readout')).toHaveTextContent('2,400 sq.ft')
    expect(screen.getByTestId('estimate-range')).toHaveTextContent('₹65.5L – ₹83.3L')

    // Move slider to 4,000 sq.ft (Bespoke INR 3,100 => 1.24 Cr midpoint => ₹1.09 Cr – ₹1.39 Cr)
    fireEvent.change(screen.getByLabelText(/Carpet Area/i), {
      target: { value: '4000' },
    })
    expect(screen.getByTestId('area-readout')).toHaveTextContent('4,000 sq.ft')
    expect(screen.getByTestId('estimate-range')).toHaveTextContent('₹1.09 Cr – ₹1.39 Cr')

    // Switch to USD (Bespoke $130/sq.ft * 4,000 => $520k midpoint => $458k – $582k)
    fireEvent.click(screen.getByRole('button', { name: 'USD ($)' }))
    expect(screen.getByTestId('estimate-range')).toHaveTextContent('$458k – $582k')
  })

  it('pre-fills CTA form fields and scrolls to #contact when Request Formal Proposal is clicked', () => {
    render(<App />)

    const contactSection = document.getElementById('contact')
    contactSection.scrollIntoView = vi.fn()

    fireEvent.click(screen.getByRole('button', { name: 'Luxury Villa' }))
    fireEvent.change(screen.getByLabelText(/Carpet Area/i), {
      target: { value: '3000' },
    })
    fireEvent.click(screen.getByRole('button', { name: /Signature Luxury/i }))

    fireEvent.click(screen.getByRole('button', { name: /Request Formal Proposal/i }))

    expect(contactSection.scrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
    })
    expect(screen.getByLabelText(/Project Type & City/i)).toHaveValue(
      'Luxury Villa (~3,000 sq.ft, Signature Luxury)'
    )
    expect(screen.getByLabelText(/Approximate Budget Tier/i)).toHaveValue(
      '₹45L+ / Villa / Commercial'
    )
  })
})

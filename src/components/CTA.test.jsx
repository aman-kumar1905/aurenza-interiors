import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react'
import CTA from './CTA'

describe('CTA consultation form', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  afterEach(() => {
    cleanup()
  })

  it('shows a validation error when submitted with missing fields', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch')
    render(<CTA />)

    fireEvent.click(screen.getByRole('button', { name: /Request Design Consultation/i }))

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Please complete all four fields before submitting.'
    )
    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('submits valid consultation data to /submit-lead and displays success state', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({ status: 'ok' }),
    })

    render(<CTA />)

    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: 'Aarav Mehta' },
    })
    fireEvent.change(screen.getByLabelText(/Phone \/ WhatsApp/i), {
      target: { value: '+91 98765 43210' },
    })
    fireEvent.change(screen.getByLabelText(/Project Type & City/i), {
      target: { value: '3BHK Turnkey, Ranchi' },
    })
    fireEvent.change(screen.getByLabelText(/Approximate Budget Tier/i), {
      target: { value: '₹20L – ₹45L (3BHK / Full Turnkey)' },
    })

    fireEvent.click(screen.getByRole('button', { name: /Request Design Consultation/i }))

    await waitFor(() => {
      expect(fetchSpy).toHaveBeenCalledWith(
        'https://ai-lead-engine-backend.onrender.com/submit-lead',
        expect.objectContaining({
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: 'Aarav Mehta',
            phone: '+91 98765 43210',
            project_type_city: '3BHK Turnkey, Ranchi',
            budget_tier: '₹20L – ₹45L (3BHK / Full Turnkey)',
            source: 'aurenza-interiors-form',
            client_id: 'demo_interior',
          }),
        })
      )
    })

    expect(await screen.findByText(/Consultation Request Received/i)).toBeInTheDocument()
  })

  it('shows an error alert when the backend request fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 500,
    })

    render(<CTA />)

    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: 'Aarav Mehta' },
    })
    fireEvent.change(screen.getByLabelText(/Phone \/ WhatsApp/i), {
      target: { value: '+91 98765 43210' },
    })
    fireEvent.change(screen.getByLabelText(/Project Type & City/i), {
      target: { value: '3BHK Turnkey, Ranchi' },
    })
    fireEvent.change(screen.getByLabelText(/Approximate Budget Tier/i), {
      target: { value: '₹20L – ₹45L (3BHK / Full Turnkey)' },
    })

    fireEvent.click(screen.getByRole('button', { name: /Request Design Consultation/i }))

    expect(await screen.findByRole('alert')).toHaveTextContent(
      /could not submit your request/i
    )
  })
})

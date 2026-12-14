import { useEffect, useState } from 'react'
import { Sparkles, CheckCircle2, AlertCircle } from 'lucide-react'
import { openLeadWidget } from '../utils/widgetTrigger'
import Reveal from './Reveal'
import ctaImage from '../assets/images/projects/modern-residence.jpg'

const SUBMIT_LEAD_URL = 'https://ai-lead-engine-backend.onrender.com/submit-lead'

const BUDGET_TIERS = [
  'Under ₹10L (Single Room / Refresh)',
  '₹10L – ₹20L (2BHK / Partial Scope)',
  '₹20L – ₹45L (3BHK / Full Turnkey)',
  '₹45L+ / Villa / Commercial',
  'International ($35k – $100k+)',
]

const initialForm = {
  name: '',
  phone: '',
  projectTypeCity: '',
  budgetTier: '',
}

export default function CTA({ prefilledLead = null }) {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    if (!prefilledLead) return
    setForm((prev) => ({
      ...prev,
      projectTypeCity: prefilledLead.projectTypeCity ?? prev.projectTypeCity,
      budgetTier: prefilledLead.budgetTier ?? prev.budgetTier,
    }))
    setStatus('idle')
    setErrorMessage('')
  }, [prefilledLead])

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (status === 'error') {
      setStatus('idle')
      setErrorMessage('')
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()

    const trimmedName = form.name.trim()
    const trimmedPhone = form.phone.trim()
    const trimmedProject = form.projectTypeCity.trim()

    if (!trimmedName || !trimmedPhone || !trimmedProject || !form.budgetTier) {
      setStatus('error')
      setErrorMessage('Please complete all four fields before submitting.')
      return
    }

    if (trimmedPhone.replace(/\D/g, '').length < 7) {
      setStatus('error')
      setErrorMessage('Please enter a valid phone or WhatsApp number.')
      return
    }

    setStatus('submitting')
    setErrorMessage('')

    try {
      const response = await fetch(SUBMIT_LEAD_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          phone: trimmedPhone,
          project_type_city: trimmedProject,
          budget_tier: form.budgetTier,
          source: 'aurenza-interiors-form',
          client_id: 'demo_interior',
        }),
      })

      if (!response.ok) {
        throw new Error(`Submission failed (${response.status})`)
      }

      setStatus('success')
      setForm(initialForm)
    } catch {
      setStatus('error')
      setErrorMessage(
        'We could not submit your request right now. Please try again or use our AI Studio Concierge.'
      )
    }
  }

  return (
    <section id="contact" className="relative bg-charcoal py-24 md:py-32 px-6 md:px-12 overflow-hidden border-t border-ivory/10">
      <Reveal className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-center text-ivory">
        <div className="lg:col-span-5 text-center lg:text-left space-y-6">
          <div>
            <p className="text-xs md:text-sm tracking-[0.3em] uppercase text-champagne font-sans mb-4">
              Private Consultation
            </p>
            <h2 className="font-serif text-4xl md:text-5xl leading-[1.1] mb-5">
              Have a Space in Mind?
            </h2>
            <p className="font-sans text-base md:text-lg text-ivory/80">
              Share your project brief for a studio callback, or get an instant ballpark estimate with our AI Design Concierge.
            </p>
          </div>

          <div className="aspect-[3/2] max-w-md mx-auto lg:mx-0 overflow-hidden border border-ivory/15 bg-charcoal">
            <img
              src={ctaImage}
              alt="Warm travertine and fluted timber living room in evening light"
              width={1462}
              height={914}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>

          <button
            type="button"
            onClick={openLeadWidget}
            className="inline-flex items-center justify-center gap-2 border border-champagne text-champagne px-6 py-3 text-sm tracking-wide hover:bg-champagne hover:text-charcoal transition-colors duration-300"
          >
            <Sparkles size={16} className="shrink-0" aria-hidden="true" />
            <span>
              Or Scope Your Project Instantly{' '}
              <span className="whitespace-nowrap">with AI</span>
            </span>
          </button>
        </div>

        <div className="lg:col-span-7 bg-ivory/5 backdrop-blur-md border border-ivory/15 p-6 md:p-8">
          {status === 'success' ? (
            <div className="py-10 text-center space-y-4" role="status">
              <CheckCircle2 className="mx-auto text-champagne" size={40} aria-hidden="true" />
              <h3 className="font-serif text-2xl text-ivory">Consultation Request Received</h3>
              <p className="font-sans text-sm text-ivory/75 max-w-md mx-auto">
                Thank you. Our senior design concierge will review your brief and connect with you shortly.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-2 border border-ivory/40 text-ivory px-5 py-2 text-xs tracking-wide hover:bg-ivory hover:text-charcoal transition-colors duration-300"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form id="cta-form" onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cta-name" className="block text-xs tracking-wider uppercase text-ivory/75 font-sans mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="cta-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. Aarav Mehta"
                    className="w-full bg-ivory/5 border border-ivory/25 px-3.5 py-2.5 text-sm text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-champagne transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="cta-phone" className="block text-xs tracking-wider uppercase text-ivory/75 font-sans mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="cta-phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full bg-ivory/5 border border-ivory/25 px-3.5 py-2.5 text-sm text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-champagne transition-colors"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label htmlFor="cta-project" className="block text-xs tracking-wider uppercase text-ivory/75 font-sans mb-1.5">
                    Project Type &amp; City
                  </label>
                  <input
                    id="cta-project"
                    name="projectTypeCity"
                    type="text"
                    required
                    value={form.projectTypeCity}
                    onChange={handleChange}
                    placeholder="e.g. 3BHK Turnkey, Ranchi"
                    className="w-full bg-ivory/5 border border-ivory/25 px-3.5 py-2.5 text-xs sm:text-sm text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-champagne transition-colors"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="cta-budget" className="block text-xs tracking-wider uppercase text-ivory/75 font-sans mb-1.5">
                    Approximate Budget Tier
                  </label>
                  <select
                    id="cta-budget"
                    name="budgetTier"
                    required
                    value={form.budgetTier}
                    onChange={handleChange}
                    className="w-full bg-charcoal border border-ivory/25 px-3.5 py-2.5 text-sm text-ivory focus:outline-none focus:border-champagne transition-colors"
                  >
                    <option value="">Select budget range</option>
                    {BUDGET_TIERS.map((tier) => (
                      <option key={tier} value={tier}>
                        {tier}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {status === 'error' && errorMessage && (
                <div className="flex items-start gap-2 text-xs font-sans text-champagne bg-ivory/5 border border-champagne/40 px-3 py-2" role="alert">
                  <AlertCircle size={15} className="shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full bg-ivory text-charcoal px-7 py-3 text-sm font-medium tracking-wide hover:bg-champagne transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'submitting' ? 'Sending Consultation Request...' : 'Request Design Consultation'}
              </button>
            </form>
          )}
        </div>
      </Reveal>
    </section>
  )
}

import { useMemo, useState } from 'react'
import { Sparkles, ArrowDownRight } from 'lucide-react'
import { openLeadWidget } from '../utils/widgetTrigger'
import Reveal from './Reveal'

export const SPACE_TYPES = [
  { id: 'residence', label: 'Residence / Apartment', baseWeeks: 10 },
  { id: 'villa', label: 'Luxury Villa', baseWeeks: 14 },
  { id: 'commercial', label: 'Commercial Studio', baseWeeks: 9 },
]

export const FINISH_TIERS = [
  {
    id: 'contemporary',
    label: 'Contemporary',
    inrRate: 2200,
    usdRate: 85,
    weeksMod: 0,
    description: 'Clean architectural lines, modular millwork & warm neutral palette.',
  },
  {
    id: 'bespoke',
    label: 'Bespoke',
    inrRate: 3100,
    usdRate: 130,
    weeksMod: 2,
    description: 'Custom veneer joinery, natural stone surfaces & layered lighting.',
  },
  {
    id: 'signature',
    label: 'Signature Luxury',
    inrRate: 4200,
    usdRate: 180,
    weeksMod: 4,
    description: 'Bookmatched marble, heirloom brass hardware & full automation.',
  },
]

export function formatEstimateValue(amount, currency) {
  if (currency === 'USD') {
    if (amount >= 1_000_000) {
      return `$${(amount / 1_000_000).toFixed(2)}M`
    }
    return `$${Math.round(amount / 1_000)}k`
  }

  if (amount >= 10_000_000) {
    return `₹${(amount / 10_000_000).toFixed(2)} Cr`
  }
  return `₹${(amount / 100_000).toFixed(1)}L`
}

export function mapToCtaBudgetTier(midpoint, currency) {
  if (currency === 'USD') {
    return 'International ($35k – $100k+)'
  }
  if (midpoint < 1_000_000) return 'Under ₹10L (Single Room / Refresh)'
  if (midpoint < 2_000_000) return '₹10L – ₹20L (2BHK / Partial Scope)'
  if (midpoint < 4_500_000) return '₹20L – ₹45L (3BHK / Full Turnkey)'
  return '₹45L+ / Villa / Commercial'
}

export default function ProjectEstimator({ onRequestProposal }) {
  const [currency, setCurrency] = useState('INR')
  const [spaceTypeId, setSpaceTypeId] = useState('residence')
  const [area, setArea] = useState(2400)
  const [tierId, setTierId] = useState('bespoke')

  const selectedSpace =
    SPACE_TYPES.find((s) => s.id === spaceTypeId) || SPACE_TYPES[0]
  const selectedTier =
    FINISH_TIERS.find((t) => t.id === tierId) || FINISH_TIERS[1]

  const calculation = useMemo(() => {
    const rate = currency === 'INR' ? selectedTier.inrRate : selectedTier.usdRate
    const midpoint = area * rate
    const low = Math.round(midpoint * 0.88)
    const high = Math.round(midpoint * 1.12)

    const minWeeks =
      selectedSpace.baseWeeks +
      Math.round(area / 1000) * 2 +
      selectedTier.weeksMod
    const maxWeeks = minWeeks + 4

    return {
      rate,
      midpoint,
      lowFormatted: formatEstimateValue(low, currency),
      highFormatted: formatEstimateValue(high, currency),
      timeline: `${minWeeks}–${maxWeeks} Weeks`,
    }
  }, [area, currency, selectedSpace.baseWeeks, selectedTier])

  function handleFormalProposal() {
    const formattedArea = area.toLocaleString('en-US')
    const payload = {
      projectTypeCity: `${selectedSpace.label} (~${formattedArea} sq.ft, ${selectedTier.label})`,
      budgetTier: mapToCtaBudgetTier(calculation.midpoint, currency),
    }

    if (typeof onRequestProposal === 'function') {
      onRequestProposal(payload)
    }

    const isMobileViewport =
      typeof window !== 'undefined' && window.innerWidth < 768
    const scrollTarget = isMobileViewport
      ? document.getElementById('cta-form') || document.getElementById('contact')
      : document.getElementById('contact')

    if (scrollTarget && typeof scrollTarget.scrollIntoView === 'function') {
      scrollTarget.scrollIntoView(
        scrollTarget.id === 'cta-form'
          ? { behavior: 'smooth', block: 'center' }
          : { behavior: 'smooth' }
      )
    }
  }

  return (
    <section
      id="estimator"
      className="bg-ivory py-24 md:py-32 px-6 md:px-12 border-t border-charcoal/10"
    >
      <Reveal className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs md:text-sm tracking-[0.3em] uppercase text-earth font-sans mb-4">
              Turnkey Ballpark Estimator
            </p>
            <h2 className="font-serif text-3xl md:text-5xl leading-[1.15] text-charcoal">
              Scope Your Investment With Clarity.
            </h2>
          </div>

          <div
            className="inline-flex self-start md:self-auto border border-charcoal/20 bg-sand/50 p-1"
            role="group"
            aria-label="Currency toggle"
          >
            <button
              type="button"
              onClick={() => setCurrency('INR')}
              aria-pressed={currency === 'INR'}
              className={`px-4 py-1.5 text-xs font-sans tracking-wider uppercase transition-colors ${
                currency === 'INR'
                  ? 'bg-charcoal text-ivory'
                  : 'text-charcoal/70 hover:text-charcoal'
              }`}
            >
              INR (₹)
            </button>
            <button
              type="button"
              onClick={() => setCurrency('USD')}
              aria-pressed={currency === 'USD'}
              className={`px-4 py-1.5 text-xs font-sans tracking-wider uppercase transition-colors ${
                currency === 'USD'
                  ? 'bg-charcoal text-ivory'
                  : 'text-charcoal/70 hover:text-charcoal'
              }`}
            >
              USD ($)
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-10">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-earth font-sans mb-4">
                1. Space Type
              </p>
              <div className="flex flex-wrap gap-3">
                {SPACE_TYPES.map((space) => {
                  const active = space.id === spaceTypeId
                  return (
                    <button
                      key={space.id}
                      type="button"
                      onClick={() => setSpaceTypeId(space.id)}
                      aria-pressed={active}
                      className={`px-5 py-2.5 text-sm font-sans border transition-colors ${
                        active
                          ? 'bg-charcoal text-ivory border-charcoal'
                          : 'bg-transparent text-charcoal border-charcoal/20 hover:border-charcoal'
                      }`}
                    >
                      {space.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between mb-4">
                <label
                  htmlFor="estimator-area-slider"
                  className="text-xs tracking-[0.2em] uppercase text-earth font-sans"
                >
                  2. Carpet Area
                </label>
                <span
                  data-testid="area-readout"
                  className="font-serif text-2xl md:text-3xl text-charcoal"
                >
                  {area.toLocaleString('en-US')} sq.ft
                </span>
              </div>
              <input
                id="estimator-area-slider"
                type="range"
                min={800}
                max={8000}
                step={100}
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="w-full accent-charcoal cursor-pointer"
              />
              <div className="flex justify-between text-xs font-sans text-charcoal/50 mt-2">
                <span>800 sq.ft</span>
                <span>4,400 sq.ft</span>
                <span>8,000 sq.ft</span>
              </div>
            </div>

            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-earth font-sans mb-4">
                3. Finish Tier
              </p>
              <div className="grid sm:grid-cols-3 gap-4">
                {FINISH_TIERS.map((tier) => {
                  const active = tier.id === tierId
                  const rateLabel =
                    currency === 'INR'
                      ? `₹${tier.inrRate.toLocaleString('en-IN')}/sq.ft`
                      : `$${tier.usdRate}/sq.ft`
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setTierId(tier.id)}
                      aria-pressed={active}
                      className={`text-left p-5 border transition-colors ${
                        active
                          ? 'bg-sand border-charcoal'
                          : 'bg-transparent border-charcoal/15 hover:border-charcoal/40'
                      }`}
                    >
                      <p className="font-serif text-xl text-charcoal">{tier.label}</p>
                      <p className="mt-1 text-xs font-sans font-medium text-earth tracking-wide">
                        {rateLabel}
                      </p>
                      <p className="mt-3 text-xs font-sans text-charcoal/70 leading-relaxed">
                        {tier.description}
                      </p>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-charcoal text-ivory p-8 md:p-10 border border-charcoal">
            <p className="text-xs tracking-[0.25em] uppercase text-champagne font-sans">
              Indicative Turnkey Investment
            </p>
            <p
              data-testid="estimate-range"
              className="mt-4 font-serif text-3xl md:text-4xl text-ivory"
            >
              {calculation.lowFormatted} &ndash; {calculation.highFormatted}
            </p>
            <p className="mt-2 text-xs font-sans text-ivory/60">
              Based on {area.toLocaleString('en-US')} sq.ft &bull; {selectedTier.label} (&plusmn;12% band)
            </p>

            <div className="mt-8 pt-6 border-t border-ivory/15 grid grid-cols-2 gap-6">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-ivory/55 font-sans">
                  Space Profile
                </p>
                <p className="mt-1 text-sm font-sans text-ivory">
                  {selectedSpace.label}
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-ivory/55 font-sans">
                  Estimated Execution
                </p>
                <p
                  data-testid="estimate-timeline"
                  className="mt-1 text-sm font-sans text-champagne"
                >
                  {calculation.timeline}
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={openLeadWidget}
                className="w-full inline-flex items-center justify-center gap-2 bg-champagne text-charcoal px-6 py-3.5 text-sm font-medium tracking-wide hover:bg-ivory transition-colors duration-300"
              >
                <Sparkles size={16} aria-hidden="true" />
                Lock This Scope with AI Concierge
              </button>
              <button
                type="button"
                onClick={handleFormalProposal}
                className="w-full inline-flex items-center justify-center gap-2 border border-ivory/35 text-ivory px-6 py-3.5 text-sm tracking-wide hover:bg-ivory hover:text-charcoal transition-colors duration-300"
              >
                <span>Request Formal Proposal</span>
                <ArrowDownRight size={16} aria-hidden="true" />
              </button>
            </div>

            <p className="mt-6 text-[11px] font-sans text-ivory/50 leading-relaxed">
              Indicative turnkey estimate. Final quotation follows site measurement and 3D material lock.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

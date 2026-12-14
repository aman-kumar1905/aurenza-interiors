import { useEffect, useState } from 'react'
import { X, MapPin, Check, Sparkles } from 'lucide-react'
import { openLeadWidget } from '../utils/widgetTrigger'

export default function ProjectDrawer({ project, onClose }) {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    setActiveSlide(0)
  }, [project?.id])

  useEffect(() => {
    if (!project) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  if (!project) return null

  const gallery = project.gallery?.length
    ? project.gallery
    : [{ src: project.image, alt: project.title }]
  const currentImage = gallery[activeSlide] || gallery[0]

  function handleScopeWithAI() {
    onClose()
    openLeadWidget()
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-drawer-title"
    >
      <div
        className="fixed inset-0 bg-charcoal/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-[calc(100%-2.5rem)] sm:w-full max-w-2xl bg-ivory text-charcoal h-full overflow-y-auto shadow-2xl flex flex-col">
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 md:px-8 py-5 bg-ivory/95 backdrop-blur-md border-b border-charcoal/10">
          <div>
            <p className="text-[11px] tracking-[0.25em] uppercase text-earth font-sans">
              {project.category}
            </p>
            <h2
              id="project-drawer-title"
              className="font-serif text-2xl md:text-3xl text-charcoal mt-0.5"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center border border-charcoal/15 text-charcoal hover:bg-charcoal hover:text-ivory transition-colors"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 md:p-8 space-y-8 flex-1">
          <div>
            <div className="aspect-[16/10] overflow-hidden bg-sand">
              <img
                src={currentImage.src}
                alt={currentImage.alt}
                width={1600}
                height={1000}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>

            {gallery.length > 1 && (
              <div className="grid grid-cols-3 gap-3 mt-3">
                {gallery.map((item, idx) => (
                  <button
                    key={item.alt}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`View gallery image ${idx + 1}`}
                    aria-pressed={idx === activeSlide}
                    className={`aspect-[16/10] overflow-hidden border-2 transition-colors ${
                      idx === activeSlide
                        ? 'border-champagne'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      width={400}
                      height={250}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-charcoal/15">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-earth font-sans">
                Location
              </p>
              <p className="mt-1 text-sm font-sans text-charcoal flex items-center gap-1">
                <MapPin size={13} className="shrink-0 text-earth" aria-hidden="true" />
                <span>{project.location}</span>
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-earth font-sans">
                Area
              </p>
              <p className="mt-1 text-sm font-sans text-charcoal">{project.area}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-earth font-sans">
                Timeline
              </p>
              <p className="mt-1 text-sm font-sans text-charcoal">{project.timeline}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-earth font-sans">
                Scope
              </p>
              <p className="mt-1 text-sm font-sans text-charcoal">{project.scope}</p>
            </div>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.25em] text-earth font-sans mb-3">
              Architectural Brief
            </h3>
            <p className="font-sans text-base leading-relaxed text-charcoal/80">
              {project.brief}
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.25em] text-earth font-sans mb-3">
              Key Deliverables
            </h3>
            <ul className="space-y-2.5">
              {project.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-sans text-charcoal/80"
                >
                  <Check size={16} className="shrink-0 text-champagne mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.25em] text-earth font-sans mb-3">
              Material Palette
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {project.palette.map((swatch) => (
                <div
                  key={swatch.name}
                  className="border border-charcoal/10 bg-sand/40 p-2.5"
                >
                  <span
                    className="block h-8 w-full border border-charcoal/10 mb-2"
                    style={{ backgroundColor: swatch.hex }}
                    aria-hidden="true"
                  />
                  <p className="text-xs font-sans font-medium text-charcoal leading-snug">
                    {swatch.name}
                  </p>
                  <p className="text-[11px] font-sans text-charcoal/55 uppercase mt-0.5">
                    {swatch.hex}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-charcoal text-ivory px-6 md:px-8 py-5 border-t border-ivory/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="font-sans text-xs text-ivory/70">
            Planning a space with comparable scale and materiality?
          </p>
          <button
            type="button"
            onClick={handleScopeWithAI}
            className="inline-flex items-center justify-center gap-2 bg-champagne text-charcoal px-5 py-2.5 text-sm font-medium tracking-wide hover:bg-ivory transition-colors duration-300 shrink-0"
          >
            <Sparkles size={15} aria-hidden="true" />
            Scope a Similar Space with AI
          </button>
        </div>
      </aside>
    </div>
  )
}

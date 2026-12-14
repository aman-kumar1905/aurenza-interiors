import { useState } from 'react'
import Reveal from './Reveal'
import { testimonials } from '../data/testimonials'
import aboutImage from '../assets/images/about/about-main.jpg'

export default function ClientVoicesStudio() {
  const [index, setIndex] = useState(0)
  const testimonial = testimonials[index]

  return (
    <section id="about">
      <div className="bg-charcoal text-ivory py-24 md:py-32 px-6 md:px-12">
        <Reveal className="max-w-4xl mx-auto text-center">
          <p className="text-xs md:text-sm tracking-[0.3em] uppercase text-champagne font-sans mb-6">
            Client Voices
          </p>
          <p className="font-serif text-2xl md:text-4xl leading-[1.4] italic">
            &ldquo;{testimonial.quote}&rdquo;
          </p>
          <p className="mt-8 font-sans text-sm tracking-wide uppercase text-ivory/65">
            {testimonial.name} &mdash; {testimonial.projectType}
          </p>

          {testimonials.length > 1 && (
            <div className="flex justify-center gap-1 mt-10">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  aria-label={`Show testimonial ${i + 1}`}
                  aria-pressed={i === index}
                  onClick={() => setIndex(i)}
                  className="p-3"
                >
                  <span
                    className={`block h-1.5 w-6 transition-colors duration-300 ${
                      i === index ? 'bg-champagne' : 'bg-ivory/30'
                    }`}
                  />
                </button>
              ))}
            </div>
          )}
        </Reveal>
      </div>

      <div className="bg-sand py-24 md:py-32 px-6 md:px-12">
        <Reveal className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="aspect-[3/4] overflow-hidden bg-ivory">
            <img
              src={aboutImage}
              alt="AURENZA INTERIORS design studio workspace"
              width={2000}
              height={2667}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="border-t border-charcoal/15 pt-8 md:border-t-0 md:pt-0">
            <p className="text-xs md:text-sm tracking-[0.3em] uppercase text-earth font-sans mb-6">
              About the Studio
            </p>
            <h2 className="font-serif text-3xl md:text-5xl leading-[1.15] text-charcoal mb-8">
              Designing Spaces With Intention.
            </h2>
            <p className="text-charcoal/70 font-sans text-base md:text-lg leading-relaxed max-w-[55ch]">
              AURENZA INTERIORS approaches every space through design thinking,
              personalisation, craftsmanship and materiality — always weighed
              against how a space actually functions day to day, and built to
              stay visually relevant well beyond the day it&apos;s finished.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

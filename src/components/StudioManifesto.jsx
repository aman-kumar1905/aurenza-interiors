import Reveal from './Reveal'
import { stats } from '../data/stats'
import vignetteImage from '../assets/images/manifesto-staircase.png'
import philosophyImage from '../assets/images/philosophy/philosophy-main.jpg'

const pillars = [
  '01 — Spatial Proportion & Natural Light',
  '02 — Honest Stone, Timber & Brushed Brass',
  '03 — End-to-End Turnkey Execution',
]

const principles = [
  'Natural materials',
  'Timeless forms',
  'Natural light',
  'Functional planning',
  'Human-scale design',
  'Carefully selected details',
]

export default function StudioManifesto() {
  return (
    <section id="manifesto" className="bg-ivory">
      <div className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <Reveal>
            <p className="text-xs md:text-sm tracking-[0.3em] uppercase text-earth font-sans mb-6">
              Studio Manifesto
            </p>
            <h2 className="font-serif text-3xl md:text-5xl leading-[1.15] text-charcoal max-w-xl">
              We create interiors that feel considered, timeless and distinctly
              yours.
            </h2>
            <p className="mt-8 text-charcoal/70 font-sans text-base md:text-lg leading-relaxed max-w-[60ch]">
              Every project is approached through spatial planning, material
              selection, lighting, furniture and craftsmanship — balanced with
              functionality and visual harmony, so the result feels like it
              could only belong to the people living in it.
            </p>
            <ul className="mt-10 border-b border-charcoal/15">
              {pillars.map((pillar) => (
                <li
                  key={pillar}
                  className="border-t border-charcoal/15 py-3.5 text-xs tracking-[0.18em] uppercase font-sans text-charcoal/70"
                >
                  {pillar}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08} className="md:pl-8">
            <figure>
              <div className="aspect-[4/5] max-h-[580px] overflow-hidden bg-sand">
                <img
                  src={vignetteImage}
                  alt="Sculptural walnut and travertine curved staircase with brushed brass handrail and olive tree in diffused daylight"
                  width={1200}
                  height={1500}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover scale-[1.03]"
                />
              </div>
              <figcaption className="mt-3 pt-3 border-t border-charcoal/15 text-[11px] tracking-[0.2em] uppercase font-sans text-earth">
                ATELIER STUDY — TRAVERTINE, FLUTED WALNUT &amp; DIFFUSED LIGHT
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>

      <div className="bg-charcoal text-ivory py-24 md:py-32 px-6 md:px-12">
        <Reveal className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
            <div className="order-2 md:order-1 aspect-[3/2] overflow-hidden bg-charcoal">
              <img
                src={philosophyImage}
                alt="Natural wood and stone materials in a minimalist interior"
                width={2000}
                height={1333}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="order-1 md:order-2">
              <h3 className="font-serif text-4xl md:text-6xl leading-[1.1]">
                Less Noise.
                <br />
                More Meaning.
              </h3>
              <ul className="mt-10 grid grid-cols-2 gap-x-8 gap-y-4 font-sans text-sm md:text-base text-ivory/75">
                {principles.map((principle) => (
                  <li key={principle} className="border-t border-ivory/15 pt-3">
                    {principle}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-20 pt-12 border-t border-ivory/15 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center">
            {stats.map((stat) => (
              <div key={stat.id}>
                <p className="font-serif text-4xl md:text-5xl text-champagne">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs md:text-sm tracking-wide uppercase text-ivory/65 font-sans">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

import Reveal from './Reveal'
import mainImage from '../assets/images/process-story/process-main.jpg'
import detail1 from '../assets/images/process-story/process-detail-1.jpg'
import detail2 from '../assets/images/process-story/process-detail-2.jpg'

const timelineSteps = [
  {
    id: 'site-brief',
    number: '01',
    title: 'Site & Brief',
    description:
      'On-site architectural measurements, natural light mapping, lifestyle discovery, and clear turnkey budget alignment.',
  },
  {
    id: 'design-lock',
    number: '02',
    title: '3D Design Lock',
    description:
      'Measured working drawings, tactile stone-and-timber material boards, lighting plans, and photorealistic 3D sign-off.',
  },
  {
    id: 'turnkey-handover',
    number: '03',
    title: 'Turnkey Handover',
    description:
      'Precision factory millwork, dedicated site supervision, bespoke furniture styling, and final quality walkthrough.',
  },
]

export default function ArchitecturalTimeline() {
  return (
    <section id="process" className="bg-ivory py-24 md:py-32 px-6 md:px-12">
      <Reveal className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14">
          <p className="text-xs md:text-sm tracking-[0.3em] uppercase text-earth font-sans mb-4">
            Architectural Process
          </p>
          <h2 className="font-serif text-3xl md:text-5xl leading-[1.15] text-charcoal">
            From Concept to Turnkey Space.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 mb-16">
          <div className="md:col-span-2 aspect-[16/10] overflow-hidden bg-sand">
            <img
              src={mainImage}
              alt="Interior design mood board with material samples"
              width={1600}
              height={1000}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-rows-2 gap-6 md:gap-8">
            <div className="aspect-[16/9] overflow-hidden bg-sand">
              <img
                src={detail1}
                alt="Architectural measured drawing with drafting tools"
                width={800}
                height={450}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[16/9] overflow-hidden bg-sand">
              <img
                src={detail2}
                alt="Fabric and material samples pinned to a mood board"
                width={800}
                height={450}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {timelineSteps.map((step) => (
            <li key={step.id} className="border-t border-charcoal/15 pt-6">
              <span className="font-serif text-3xl text-champagne">{step.number}</span>
              <h3 className="font-serif text-xl md:text-2xl text-charcoal mt-3 mb-2">
                {step.title}
              </h3>
              <p className="text-charcoal/70 font-sans text-sm md:text-base leading-relaxed">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  )
}

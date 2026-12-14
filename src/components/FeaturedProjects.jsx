import { useEffect, useState } from 'react'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { projects } from '../data/projects'
import { openLeadWidget } from '../utils/widgetTrigger'
import ProjectDrawer from './ProjectDrawer'
import Reveal from './Reveal'

function ProjectCard({ project, onSelect, index }) {
  const spanClass =
    project.layout === 'wide'
      ? 'md:col-span-2'
      : project.layout === 'tall'
      ? 'md:row-span-2'
      : ''
  const imageBoxClass =
    project.layout === 'tall'
      ? 'w-full min-h-[340px] aspect-[3/4] md:min-h-0 md:aspect-auto md:h-full'
      : 'w-full min-h-[300px] sm:min-h-0 aspect-[4/3] sm:aspect-[16/10]'

  return (
    <Reveal
      as="article"
      delay={index * 0.06}
      className={`group relative ${spanClass}`}
    >
      <div className="relative h-full w-full overflow-hidden">
        <div
          className={`${imageBoxClass} overflow-hidden ${
            project.secondaryImage ? 'grid grid-cols-[2fr_1fr] gap-1' : ''
          }`}
        >
          <img
            src={project.image}
            alt={`${project.title} — ${project.category}`}
            width={1600}
            height={1000}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          {project.secondaryImage && (
            <img
              src={project.secondaryImage}
              alt={`${project.title} detail`}
              width={800}
              height={1000}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/55 to-transparent pointer-events-none" />
        <button
          type="button"
          aria-label={`View case study for ${project.title}`}
          onClick={() => onSelect(project)}
          className="absolute inset-0 z-10 cursor-pointer text-left"
        />
        <div className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none p-6 md:p-8 text-ivory">
          <p className="text-xs tracking-[0.25em] uppercase font-sans mb-2 line-clamp-1">
            {project.category} &bull; {project.location}
          </p>
          <div className="flex items-center gap-3">
            <h3 className="font-serif text-2xl md:text-3xl leading-tight line-clamp-2 transition-transform duration-300 group-hover:-translate-y-1">
              {project.title}
            </h3>
            <ArrowUpRight
              className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              size={22}
              aria-hidden="true"
            />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-sans text-ivory/85">
            <span>{project.area}</span>
            <span aria-hidden="true">&bull;</span>
            <span>{project.scope}</span>
            <span aria-hidden="true">&bull;</span>
            <span>{project.timeline}</span>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="text-xs font-sans tracking-wide text-champagne underline underline-offset-4">
              Open Case Study
            </span>
            <button
              type="button"
              onClick={openLeadWidget}
              className="pointer-events-auto inline-flex items-center gap-1.5 border border-ivory/40 bg-charcoal/60 backdrop-blur-sm px-3.5 py-1.5 text-xs font-sans tracking-wide text-ivory hover:bg-champagne hover:text-charcoal hover:border-champagne transition-colors duration-300"
            >
              <Sparkles size={13} aria-hidden="true" />
              Estimate Similar Space
            </button>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export default function FeaturedProjects({ onDrawerOpenChange }) {
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    if (typeof onDrawerOpenChange === 'function') {
      onDrawerOpenChange(Boolean(selectedProject))
    }
  }, [selectedProject, onDrawerOpenChange])

  return (
    <section id="projects" className="bg-sand py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <Reveal className="mb-16 max-w-2xl">
          <p className="text-xs md:text-sm tracking-[0.3em] uppercase text-earth font-sans mb-6">
            Selected Spaces
          </p>
          <h2 className="font-serif text-3xl md:text-5xl leading-[1.15] text-charcoal">
            A glimpse into our approach to contemporary interiors.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}

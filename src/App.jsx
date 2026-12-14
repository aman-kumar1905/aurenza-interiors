import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StudioManifesto from './components/StudioManifesto'
import FeaturedProjects from './components/FeaturedProjects'
import ProjectEstimator from './components/ProjectEstimator'
import Services from './components/Services'
import ArchitecturalTimeline from './components/ArchitecturalTimeline'
import Materials from './components/Materials'
import ClientVoicesStudio from './components/ClientVoicesStudio'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  const [prefilledLead, setPrefilledLead] = useState(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const lenisRef = useRef(null)

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function'
    ) {
      return undefined
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefersReducedMotion) return undefined

    let rafId = null
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    const lenis = lenisRef.current
    if (lenis) {
      if (drawerOpen) {
        lenis.stop()
      } else {
        lenis.start()
      }
    }

    if (typeof document === 'undefined') return undefined
    const widgetHost = document.querySelector('[data-ai-lead-widget]')
    if (widgetHost) {
      if (drawerOpen) {
        widgetHost.style.opacity = '0'
        widgetHost.style.pointerEvents = 'none'
      } else {
        widgetHost.style.opacity = ''
        widgetHost.style.pointerEvents = ''
      }
    }
    return undefined
  }, [drawerOpen])

  function handleRequestProposal(payload) {
    setPrefilledLead({ ...payload, _ts: Date.now() })
  }

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <StudioManifesto />
        <FeaturedProjects onDrawerOpenChange={setDrawerOpen} />
        <ProjectEstimator onRequestProposal={handleRequestProposal} />
        <Services />
        <ArchitecturalTimeline />
        <Materials />
        <ClientVoicesStudio />
        <CTA prefilledLead={prefilledLead} />
      </main>
      <Footer />
    </MotionConfig>
  )
}

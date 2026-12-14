import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import FeaturedProjects from './FeaturedProjects'
import * as widgetTrigger from '../utils/widgetTrigger'

describe('ProjectDrawer integration in FeaturedProjects', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    document.body.style.overflow = ''
  })

  afterEach(() => {
    cleanup()
    document.body.style.overflow = ''
  })

  it('opens the case study drawer when a project card is clicked and closes on Escape', () => {
    render(<FeaturedProjects />)

    fireEvent.click(
      screen.getByRole('button', { name: /View case study for The Modern Residence/i })
    )

    const dialog = screen.getByRole('dialog')
    expect(dialog).toBeInTheDocument()
    expect(dialog).toHaveTextContent('South Delhi, India')
    expect(dialog).toHaveTextContent('Honed Travertine')
    expect(document.body.style.overflow).toBe('hidden')

    fireEvent.keyDown(window, { key: 'Escape' })

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(document.body.style.overflow).toBe('')
  })

  it('closes the drawer and calls openLeadWidget when Scope a Similar Space with AI is clicked', () => {
    const openSpy = vi.spyOn(widgetTrigger, 'openLeadWidget').mockReturnValue(true)

    render(<FeaturedProjects />)

    fireEvent.click(
      screen.getByRole('button', { name: /View case study for Earth & Form/i })
    )
    expect(screen.getByRole('dialog')).toBeInTheDocument()

    fireEvent.click(
      screen.getByRole('button', { name: /Scope a Similar Space with AI/i })
    )

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(openSpy).toHaveBeenCalledTimes(1)
  })
})

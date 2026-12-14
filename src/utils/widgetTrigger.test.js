import { describe, it, expect, vi, beforeEach } from 'vitest'
import { openLeadWidget } from './widgetTrigger'

describe('openLeadWidget', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  it('clicks the Shadow DOM launcher button when widget is closed', () => {
    const host = document.createElement('div')
    const shadow = host.attachShadow({ mode: 'open' })
    const launcher = document.createElement('button')
    launcher.setAttribute('aria-label', 'Open chat')
    launcher.setAttribute('aria-expanded', 'false')
    const clickSpy = vi.spyOn(launcher, 'click')
    shadow.appendChild(launcher)
    document.body.appendChild(host)

    const result = openLeadWidget()

    expect(result).toBe(true)
    expect(clickSpy).toHaveBeenCalledTimes(1)
  })

  it('does not toggle the launcher closed if the widget is already open', () => {
    const host = document.createElement('div')
    const shadow = host.attachShadow({ mode: 'open' })
    const launcher = document.createElement('button')
    launcher.setAttribute('aria-label', 'Close chat')
    launcher.setAttribute('aria-expanded', 'true')
    const clickSpy = vi.spyOn(launcher, 'click')
    shadow.appendChild(launcher)
    document.body.appendChild(host)

    const result = openLeadWidget()

    expect(result).toBe(true)
    expect(clickSpy).not.toHaveBeenCalled()
  })

  it('falls back to scrolling smoothly to #contact when widget is not loaded', () => {
    const contact = document.createElement('section')
    contact.id = 'contact'
    contact.scrollIntoView = vi.fn()
    document.body.appendChild(contact)

    const result = openLeadWidget()

    expect(result).toBe(false)
    expect(contact.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' })
  })
})

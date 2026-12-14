const LAUNCHER_SELECTORS = [
  'button.aiw-launcher',
  'button[aria-label="Open chat"]',
]

function isWidgetOpen(root) {
  if (root.querySelector('.aiw-window:not([hidden])')) return true
  if (root.querySelector('.aiw-window[hidden]')) return false

  const expandedBtn = root.querySelector('button[aria-expanded="true"]')
  if (expandedBtn) return true

  const closeBtn = root.querySelector('button[aria-label="Close chat"]')
  if (closeBtn) return true

  const openPanel = root.querySelector(
    '[data-open="true"], [role="dialog"]:not([hidden])'
  )
  if (openPanel) return true

  return false
}

function findLauncherButton(root) {
  for (const selector of LAUNCHER_SELECTORS) {
    const btn = root.querySelector(selector)
    if (btn) return btn
  }
  return null
}

function scrollToContactFallback() {
  const contactSection = document.getElementById('contact')
  if (contactSection && typeof contactSection.scrollIntoView === 'function') {
    contactSection.scrollIntoView({ behavior: 'smooth' })
  }
  return false
}

/**
 * Safely opens the embedded AI Lead Engine chat widget without toggling it
 * closed if it is already open. Falls back to scrolling to #contact if the
 * widget has not finished loading.
 */
export function openLeadWidget() {
  if (typeof document === 'undefined') return false

  const shadowHosts = Array.from(document.querySelectorAll('*')).filter(
    (el) => el.shadowRoot
  )

  for (const host of shadowHosts) {
    const root = host.shadowRoot
    if (!root) continue

    host.style.opacity = ''
    host.style.pointerEvents = ''

    if (isWidgetOpen(root)) {
      return true
    }

    const launcher = findLauncherButton(root)
    if (launcher) {
      launcher.click()
      return true
    }
  }

  return scrollToContactFallback()
}

import { describe, it, expect, vi, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useScrolled } from './useScrollY'

describe('useScrolled', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
    window.scrollY = 0
  })

  it('starts false at top and flips to true only when crossing the threshold', () => {
    vi.stubGlobal('requestAnimationFrame', (cb) => {
      cb()
      return 1
    })

    const { result } = renderHook(() => useScrolled(40))
    expect(result.current).toBe(false)

    act(() => {
      window.scrollY = 20
      window.dispatchEvent(new Event('scroll'))
    })
    expect(result.current).toBe(false)

    act(() => {
      window.scrollY = 120
      window.dispatchEvent(new Event('scroll'))
    })
    expect(result.current).toBe(true)
  })

  it('reflects scrolled state immediately on mount for mid-page reloads', () => {
    window.scrollY = 500

    const { result } = renderHook(() => useScrolled(40))

    expect(result.current).toBe(true)
  })
})

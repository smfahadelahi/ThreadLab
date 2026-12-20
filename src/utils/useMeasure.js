import { useState, useEffect, useCallback } from 'react'

export function useMeasure() {
  const [ref, setRef] = useState(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  useEffect(() => {
    if (!ref) return
    const ro = new ResizeObserver((entries) => {
      const e = entries[0]
      if (e) setSize({ w: e.contentRect.width, h: e.contentRect.height })
    })
    ro.observe(ref)
    setSize({ w: ref.clientWidth, h: ref.clientHeight })
    return () => ro.disconnect()
  }, [ref])
  const bind = useCallback((el) => setRef(el), [])
  return [bind, size]
}

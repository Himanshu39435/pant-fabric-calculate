import { useEffect } from 'react'
export default function useInactivity(active, onTimeout, minutes = 15) {
  useEffect(() => {
    if (!active) return undefined
    let t; const reset = () => { clearTimeout(t); t = setTimeout(onTimeout, minutes * 60000) }
    const ev = ['click', 'keydown', 'mousemove', 'touchstart']; ev.forEach((e) => window.addEventListener(e, reset)); reset()
    return () => { clearTimeout(t); ev.forEach((e) => window.removeEventListener(e, reset)) }
  }, [active, onTimeout, minutes])
}

import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export function HeroTypewriter({ phrases }) {
  const reducedMotion = usePrefersReducedMotion()
  const [text, setText] = useState(phrases[0] || '')

  useEffect(() => {
    if (reducedMotion || phrases.length === 0) {
      setText(phrases[0] || '')
      return undefined
    }

    let phraseIndex = 0
    let charIndex = phrases[0].length
    let deleting = false
    let timerId = 0
    let alive = true

    function tick() {
      if (!alive) return
      const current = phrases[phraseIndex]

      if (!deleting) {
        if (charIndex < current.length) {
          charIndex += 1
          setText(current.slice(0, charIndex))
          timerId = window.setTimeout(tick, 55)
        } else {
          deleting = true
          timerId = window.setTimeout(tick, 2200)
        }
      } else if (charIndex > 0) {
        charIndex -= 1
        setText(current.slice(0, charIndex))
        timerId = window.setTimeout(tick, 32)
      } else {
        deleting = false
        phraseIndex = (phraseIndex + 1) % phrases.length
        timerId = window.setTimeout(tick, 320)
      }
    }

    timerId = window.setTimeout(() => {
      deleting = true
      tick()
    }, 2400)

    return () => {
      alive = false
      window.clearTimeout(timerId)
    }
  }, [phrases, reducedMotion])

  return (
    <span className="text-primary">
      <span>{text}</span>
      {reducedMotion ? null : <span className="lavexa-caret" aria-hidden="true" />}
    </span>
  )
}

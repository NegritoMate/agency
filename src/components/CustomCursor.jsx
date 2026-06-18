import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function CustomCursor() {
  const cursorRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return

    let mouseX = 0, mouseY = 0
    let cursorX = 0, cursorY = 0

    const onMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    window.addEventListener('mousemove', onMouseMove)

    const ticker = () => {
      cursorX += (mouseX - cursorX) * 0.2
      cursorY += (mouseY - cursorY) * 0.2
      gsap.set(cursor, { x: cursorX, y: cursorY })
    }

    gsap.ticker.add(ticker)

    const onEnter = (e) => {
      if (e.target.closest('[data-hover], a, button, .glitch-hover')) {
        cursor.classList.add('hover')
      }
    }
    const onLeave = (e) => {
      if (e.target.closest('[data-hover], a, button, .glitch-hover')) {
        cursor.classList.remove('hover')
      }
    }

    document.addEventListener('mouseover', onEnter)
    document.addEventListener('mouseout', onLeave)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseover', onEnter)
      document.removeEventListener('mouseout', onLeave)
      gsap.ticker.remove(ticker)
    }
  }, [])

  return (
    <div ref={cursorRef} className="custom-cursor hidden lg:flex fixed pointer-events-none z-[9999] items-center justify-center mix-blend-difference">
      <div className="cursor-h"></div>
      <div className="cursor-v"></div>
    </div>
  )
}

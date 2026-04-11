import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ManifestoSection() {
  const sectionRef = useRef(null)
  const textRef = useRef(null)
  // Guardamos el texto original para que no se pierda en re-renders
  const originalText = "No hacemos sitios web. Codificamos experiencias. El código es nuestra herramienta artística. El píxel es lienzo. El movimiento es narrativa."

  useEffect(() => {
    const el = textRef.current
    if (!el) return

    // 1. Limpiamos y reconstruimos el DOM basado en el texto estático
    el.innerHTML = ''
    const words = originalText.split(/\s+/).filter(Boolean)

    words.forEach((word) => {
      const wrap = document.createElement('span')
      wrap.className = 'manifesto-word-wrap'
      wrap.style.display = 'inline-block'
      wrap.style.overflow = 'hidden'
      wrap.style.verticalAlign = 'top'

      const inner = document.createElement('span')
      inner.className = 'manifesto-word-inner'
      inner.style.display = 'inline-block'
      inner.textContent = word

      wrap.appendChild(inner)
      el.appendChild(wrap)
      el.appendChild(document.createTextNode(' '))
    })

    const ctx = gsap.context(() => {
      const wordWraps = el.querySelectorAll('.manifesto-word-wrap')

      // 2. Lógica de agrupación por líneas diferida (dentro del scheduler de GSAP)
      // D-01: gsap.delayedCall(0) reemplaza requestAnimationFrame — mismo efecto de
      // diferir el layout read (offsetTop), pero dentro del tick de GSAP para evitar
      // que los ScrollTriggers se registren fuera del scheduler (double-pump risk).
      gsap.delayedCall(0, () => {
        const lines = []
        let currentLine = []
        let lastTop = -1

        wordWraps.forEach((wrap) => {
          const top = wrap.offsetTop
          if (lastTop !== -1 && Math.abs(top - lastTop) > 5) {
            lines.push(currentLine)
            currentLine = []
          }
          currentLine.push(wrap.querySelector('.manifesto-word-inner'))
          lastTop = top
        })
        if (currentLine.length) lines.push(currentLine)

        const inners = el.querySelectorAll('.manifesto-word-inner')

        let mm = gsap.matchMedia();

        mm.add({
          desktop: "(min-width: 810px)",
          mobile: "(max-width: 809px)"
        }, (context) => {
          let { desktop } = context.conditions;

          if (desktop) {
            // Apply will-change before ScrollTrigger init to hint compositor
            gsap.set(inners, { y: '110%', opacity: 1, willChange: 'transform' });
            // 3. Animación ACELERADA y FLUIDA
            lines.forEach((line) => {
              gsap.to(line, {
                y: '0%',
                ease: 'power1.out',
                scrollTrigger: {
                  trigger: line[0],
                  start: 'top 98%',
                  end: 'top 80%',
                  scrub: 0.8,
                  // D-02: onLeave/onLeaveBack reemplazan onComplete
                  // onComplete no dispara en tweens con scrub (se congelan en lugar de completar).
                  // onLeave/onLeaveBack se disparan al cruzar los bordes del trigger — limpieza confiable.
                  onLeave: () => {
                    // Scroll pasó el end — palabra visible, liberar capa del compositor
                    line.forEach(el => { if (el) el.style.willChange = 'auto' })
                  },
                  onLeaveBack: () => {
                    // Scroll regresó por encima del start — tween revertido, liberar capa
                    line.forEach(el => { if (el) el.style.willChange = 'auto' })
                  },
                },
              })
            })
          } else {
            // Mobile: opacity-only (no transform = no layout recalc on scroll)
            // will-change: opacity is cheap — compositor handles it without repaints
            gsap.set(inners, { y: '0%', opacity: 0, willChange: 'opacity' });
            lines.forEach((line) => {
              gsap.to(line, {
                opacity: 1,
                ease: 'power1.out',
                scrollTrigger: {
                  trigger: line[0],
                  start: 'top 95%',
                  end: 'top 75%',
                  scrub: 0.4, // Reduced from 0.5 for snappier mobile response
                  // D-02: misma estrategia que desktop — onLeave/onLeaveBack para limpieza confiable
                  onLeave: () => {
                    // Scroll pasó el end — palabra visible, liberar capa
                    line.forEach(el => { if (el) el.style.willChange = 'auto' })
                  },
                  onLeaveBack: () => {
                    // Scroll regresó por encima del start — liberar capa
                    line.forEach(el => { if (el) el.style.willChange = 'auto' })
                  },
                },
              })
            })
          }

          // Decorative line — desktop only (costly scaleY scrub on mobile = skip)
          if (desktop) {
            gsap.fromTo('.manifesto-line',
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: el,
                  start: 'top 80%',
                  end: 'bottom 50%',
                  scrub: 0.6, // Explicit value instead of `true` (true = 1.0)
                },
              }
            )
          }
        });
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="min-h-screen w-full flex flex-col items-center px-6 max-[1199px]:px-32 max-[809px]:px-12 lg:px-[12vw] pb-[15dvh] lg:pb-[50vh] relative border-t border-black/5 bg-transparent"
    >
      
      <div className="w-full max-w-[1200px] flex-1 flex relative items-center justify-end max-[1199px]:justify-center">
        <h2
          ref={textRef}
          className="font-syne font-bold font-syne text-[clamp(1.5rem,6vw,3.5rem)] max-[809px]:!text-[1.75rem] max-[1199px]:text-[3.5rem] lg:text-[clamp(2.5rem,6vw,7.5rem)] leading-[0.9] uppercase text-right max-[1199px]:text-center w-full max-w-[90vw] lg:max-w-none md:w-5/6 text-black"
        >
          {originalText}
        </h2>
      </div>
    </section>
  )
}

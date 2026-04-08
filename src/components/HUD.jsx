"use client"

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function HUD() {
  const [atFooter, setAtFooter] = useState(false)
  const [showScrollInvite, setShowScrollInvite] = useState(false)
  const hudContainerRef = useRef(null)
  const scrollTimerRef = useRef(null)
  const cursorFollowerRef = useRef(null)

  useEffect(() => {
    // 1. Footer Detector — drives GSAP opacity (not inline style)
    const footer = document.querySelector('[data-footer]')
    let observer;
    if (footer) {
      observer = new IntersectionObserver(
        ([entry]) => {
          setAtFooter(entry.isIntersecting)
          // GSAP owns all HUD opacity — no React inline style conflicts
          gsap.to('.hud-all-elements', {
            opacity: entry.isIntersecting ? 0 : 1,
            pointerEvents: entry.isIntersecting ? 'none' : 'auto',
            duration: 0.5,
            ease: 'power2.out',
            overwrite: 'auto',
          })
        },
        { threshold: 0.1 }
      )
      observer.observe(footer)
    }

    // 2. Scroll Inactivity Logic
    const handleScrollActivity = () => {
      setShowScrollInvite(false)
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current)

      scrollTimerRef.current = setTimeout(() => {
        setShowScrollInvite(true)
      }, 3000)
    }

    // 3. Mouse tracking for cursor follower (desktop only)
    const moveCursor = (e) => {
      if (cursorFollowerRef.current) {
        gsap.to(cursorFollowerRef.current, {
          x: e.clientX + 25,
          y: e.clientY - 10,
          duration: 0.5,
          ease: "power2.out"
        })
      }
    }

    handleScrollActivity()
    window.addEventListener('scroll', handleScrollActivity)
    window.addEventListener('mousemove', moveCursor)

    // 4. GSAP Animations
    const ctx = gsap.context(() => {
      gsap.to('.scroll-invite-text', {
        opacity: 0.3,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      gsap.to('.scroll-arrow', {
        y: 5,
        repeat: -1,
        yoyo: true,
        duration: 0.8,
        ease: "power1.inOut"
      });

      // Mobile/Tablet scroll-hide — single, direction-debounced ScrollTrigger
      let mm = gsap.matchMedia();
      mm.add("(max-width: 1199px)", () => {
        let lastDir = 0;
        const st = ScrollTrigger.create({
          start: "top top",
          end: "max",
          onUpdate: (self) => {
            if (self.direction === lastDir) return; // debounce: skip same-direction
            lastDir = self.direction;
            if (self.direction === 1) {
              // Scrolling down — hide HUD top elements
              gsap.to('.hud-top-element', {
                opacity: 0,
                y: -10,
                duration: 0.25,
                ease: 'power2.in',
                overwrite: 'auto',
              });
            } else {
              // Scrolling up — reveal HUD top elements
              gsap.to('.hud-top-element', {
                opacity: 1,
                y: 0,
                duration: 0.3,
                ease: 'power2.out',
                overwrite: 'auto',
              });
            }
          },
        });
        // Return cleanup so matchMedia.revert() kills the ScrollTrigger
        return () => st.kill();
      });
    }, hudContainerRef)

    return () => {
      if (observer) observer.disconnect()
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current)
      window.removeEventListener('scroll', handleScrollActivity)
      window.removeEventListener('mousemove', moveCursor)
      ctx.revert()
    }
  }, [])

  // mix-blend-difference applied at container level — white inverts against any bg
  const sharedClasses = "font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-white mix-blend-difference"

  return (
    <div ref={hudContainerRef} className={`fixed inset-0 pointer-events-none z-[100] ${sharedClasses}`}>

      {/* Top Left - Status */}
      <div className="hud-all-elements hud-top-element absolute top-6 left-6 max-[1199px]:left-1/2 max-[1199px]:-translate-x-1/2 lg:top-10 lg:left-10 flex flex-col lg:flex-row items-center gap-1 lg:gap-3">
        <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
        <span className="text-[10px] text-center">STATUS: DISRUPTED</span>
      </div>

      {/* Top Right - Menu */}
      <div className="hud-all-elements hud-top-element absolute top-6 right-6 max-[1199px]:top-16 max-[1199px]:right-auto max-[1199px]:left-1/2 max-[1199px]:-translate-x-1/2 lg:top-10 lg:right-10 text-right max-[1199px]:text-center pointer-events-auto">
        <a href="#" className="hover:line-through transition-all">MENU [SYS]</a>
        <div className="mt-1 opacity-60 italic max-[1199px]:hidden">EST. 2024</div>
      </div>

      {/* Bottom Left - Vertical Info (display:none on mobile/tablet via Tailwind hidden) */}
      <div
        className="hud-all-elements absolute bottom-6 left-6 max-[1199px]:hidden lg:bottom-10 lg:left-10 opacity-60"
        style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
      >
        UI/UX // CREATIVE CODING // WEBGL
      </div>

      {/* Bottom Right - Coordinates (display:none on mobile/tablet via Tailwind hidden) */}
      <div className="hud-all-elements absolute bottom-6 right-6 max-[1199px]:hidden lg:bottom-10 lg:right-10 text-right">
        <div className="flex flex-col gap-1">
          <div>LAT: 34.6037° S</div>
          <div className="opacity-60">LON: 58.3816° W</div>
        </div>
      </div>

      {/* CURSOR FOLLOWER — desktop only, visibility controlled via Tailwind */}
      <div
        ref={cursorFollowerRef}
        className={`fixed top-0 left-0 flex flex-col items-start transition-opacity duration-700 ease-in-out max-[1199px]:hidden ${
          (showScrollInvite && !atFooter) ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="scroll-invite-text text-[12px] font-black border-b-2 border-white pb-1">
          SCROLL TO EXECUTE
        </div>
        <div className="scroll-arrow mt-2 ml-1 text-[14px]">↓</div>
      </div>

    </div>
  )
}

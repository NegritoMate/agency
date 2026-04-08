import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Cube3D from './Cube3D'

gsap.registerPlugin(ScrollTrigger)

export default function HeroSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    let mm = gsap.matchMedia();

    // Context is created implicitly by matchMedia
    mm.add({
      isDesktop: "(min-width: 1200px)",
      isMobile: "(max-width: 1199px)",
    }, (context) => {
      let { isDesktop } = context.conditions;
      
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      // Animaciones base (Y axis es rápido en móvil para no fatigar procesador)
      tl.to('.hero-line', {
        y: '0%',
        opacity: 1, // Add opacity reveal
        duration: isDesktop ? 1.5 : 0.8,
        stagger: isDesktop ? 0.1 : 0.05,
        delay: 0.2, // Faster start
      })
      .to('.hero-divider', {
        scaleX: 1,
        duration: isDesktop ? 1 : 0.6,
      }, isDesktop ? '-=1' : '-=0.4')
      .to('.hero-subtext', {
        opacity: 1,
        y: 0,
        duration: 1,
      }, isDesktop ? '-=0.8' : '-=0.3')
      
      if (isDesktop) {
        tl.to('.hero-cube', {
          opacity: 0.8,
          x: 0,
          duration: 1.5,
          ease: 'power3.out'
        }, '-=1.0')
      }

      gsap.to('.pulse-blob', {
        scale: 1.2,
        opacity: 0.15,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    }, sectionRef);

    return () => mm.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="min-h-[100dvh] w-full bg-white flex flex-col justify-center items-center relative overflow-hidden"
    >
      {/* Grid de fondo */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      ></div>

      <div className="pulse-blob absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] rounded-full bg-black/5 blur-[120px] pointer-events-none z-0"></div>

      {/* 3D CUBE WIDGET (RIGHT SIDE BIG) */}
      <div className="hero-cube hidden lg:block max-[1199px]:hidden absolute top-[50%] right-[5vw] -translate-y-1/2 z-20 opacity-0 translate-x-12 mix-blend-darken pointer-events-none scale-125">
        <Cube3D />
      </div>

      {/* ESTE ES EL BLOQUE MAESTRO */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-5 lg:px-0 max-[1199px]:px-32 max-[809px]:px-12 flex flex-col lg:translate-x-[2vw]">

        <h1 className="font-syne font-black text-[2rem] md:text-[2.5rem] lg:text-[clamp(3rem,8.5vw,10rem)] max-[809px]:!text-[2rem] max-[1199px]:text-[3rem] leading-[1.1] lg:leading-[0.85] max-[1199px]:!leading-[1.1] tracking-tighter uppercase w-full flex flex-col">

          {/* LÍNEA 1: LA */}
          <div className="w-full flex justify-start max-[1199px]:justify-center">
            <div className="overflow-hidden">
              <div className="hero-line translate-y-full opacity-0 lg:opacity-100 max-[1199px]:opacity-0 max-[1199px]:translate-y-full">LA</div>
            </div>
          </div>

          {/* LÍNEA 2: MUERTE (Con texto lateral) */}
          <div className="flex items-center gap-[3vw] mt-1 lg:-mt-4 ml-[5vw] lg:ml-[15vw] max-[809px]:flex-col max-[809px]:items-center max-[809px]:ml-0 max-[809px]:gap-1 max-[1199px]:justify-center max-[1199px]:ml-0 max-[1199px]:w-full">
            <span className="hidden lg:block max-[1199px]:hidden font-mono text-[9px] tracking-[0.2em] text-black/40 font-normal max-w-[140px] text-right uppercase leading-tight">
              DESTROYING GRID <br /> CONVENTIONS
            </span>
            <div className="overflow-hidden py-1">
              <div
                className="hero-line translate-y-full opacity-0 lg:opacity-100 max-[1199px]:opacity-0 max-[1199px]:translate-y-full text-transparent"
                style={{ WebkitTextStroke: '1px #000' }}
              >
                MUERTE
              </div>
            </div>
          </div>

          {/* LÍNEA 3: DEL + DIVIDER */}
          <div className="flex items-center gap-4 lg:gap-6 mt-1 lg:-mt-4 ml-0 lg:ml-[8vw] max-[809px]:ml-0 max-[809px]:w-full max-[1199px]:justify-center">
            <div className="overflow-hidden py-1">
              <div className="hero-line translate-y-full opacity-0 lg:opacity-100 max-[1199px]:opacity-0 max-[1199px]:translate-y-full text-[0.4em] text-black">
                DEL
              </div>
            </div>
            <div className="hero-divider w-8 md:w-24 h-[2px] bg-black scale-x-0 origin-left max-[1199px]:hidden"></div>
          </div>

          {/* LÍNEA 4: TEMPLATE */}
          <div className="w-full flex justify-start ml-5 lg:ml-[22vw] mt-1 lg:-mt-4 max-[1199px]:ml-0 max-[1199px]:justify-center">
            <div className="overflow-hidden py-1">
              <div className="hero-line translate-y-full opacity-0 lg:opacity-100 max-[1199px]:opacity-0 max-[1199px]:translate-y-full">TEMPLATE</div>
            </div>
          </div>
        </h1>

        {/* SUBTEXTO: Alineado a la composición del título */}
        <div className="mt-12 lg:mt-16 w-full max-w-[320px] ml-[5vw] lg:ml-[12vw] max-[1199px]:ml-0 max-[1199px]:mx-auto max-[809px]:mt-8 max-[1199px]:text-center">
          <p className="hero-subtext font-mono text-[10px] md:text-xs leading-relaxed text-black/50 opacity-0 translate-y-4">
            Diseño y Desarrollo Creativo de Alta Costura Digital.
            Destruimos la grilla tradicional para construir
            experiencias inmersivas que desafían la norma.
          </p>
        </div>


      </div>
    </section>

  )
}

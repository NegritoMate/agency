import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    number: '01',
    title: 'Synapse',
    tech: 'WEBGL',
    year: '2024',
    image: 'https://images.pexels.com/photos/5439050/pexels-photo-5439050.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
  {
    number: '02',
    title: 'Acid Rave',
    tech: 'BRANDING',
    year: '2023',
    image: 'https://images.pexels.com/photos/110599/pexels-photo-110599.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
  {
    number: '03',
    title: 'Neural',
    tech: 'E-COMM',
    year: '2024',
    image: 'https://images.pexels.com/photos/8428107/pexels-photo-8428107.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
]

function ProjectRow({ number, title, tech, year, image, priority }) {
  const rowRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add({
        isDesktop: "(min-width: 1200px)",
        isMobile: "(max-width: 1199px)"
      }, (context) => {
        let { isDesktop } = context.conditions;

        gsap.fromTo(rowRef.current,
          { opacity: 0, y: isDesktop ? 50 : 20 },
          {
            opacity: 1,
            y: 0,
            duration: isDesktop ? 1 : 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: rowRef.current,
              start: 'top 90%',
            },
          }
        )
      });
    }, rowRef)

    return () => ctx.revert()
  }, [])

  return (
    <a
      ref={rowRef}
      href="#"
      /* Cambiamos py-[4vw] a py-[12vw] en lg para un espaciado masivo, y py-8 pb-10 en mobile */
      className="project-row flex flex-col lg:flex-row items-start max-[1199px]:items-center lg:items-baseline justify-between py-10 max-[809px]:py-8 lg:py-[12vw] gap-4 lg:gap-0 group border-b border-white/5 last:border-none w-full"
      data-hover
    >
      <div className="flex flex-col lg:flex-row items-start max-[1199px]:items-center lg:items-baseline gap-2 lg:gap-12 z-10 w-full">
        <span className="font-mono text-[var(--accent)] text-sm md:text-md lg:text-xl opacity-40">{number}</span>
        <h3 className="font-syne font-black text-[2.5rem] max-[1199px]:!text-[1.75rem] max-[1199px]:text-center max-[1199px]:mx-auto md:text-[4rem] lg:text-[clamp(3.5rem,8vw,10rem)] leading-none uppercase project-title group-hover:italic transition-all duration-500 w-full break-words">
          {title}
        </h3>
      </div>
      <div className="flex flex-row lg:flex-col items-center justify-center lg:items-end z-10 mt-2 lg:mt-0 font-mono text-[10px] lg:text-xs tracking-widest opacity-60 lg:opacity-40 lg:group-hover:opacity-100 transition-opacity gap-4 lg:gap-0 ml-0 lg:ml-0 w-full lg:w-auto">
        <span>{tech}</span>
        <span className="hidden lg:inline">•</span>
        <span>{year}</span>
      </div>
      <div className="w-full max-[1199px]:block hidden mt-6 overflow-hidden">
        <img src={image} alt={title} className="w-full aspect-video object-cover opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500" loading={priority ? "eager" : "lazy"} fetchpriority={priority ? "high" : "auto"} />
      </div>
      <img src={image} alt={title} className="project-image pointer-events-none hidden max-[1199px]:!hidden lg:block" fetchpriority={priority ? "high" : "auto"} loading={priority ? "eager" : "lazy"} />
    </a>
  )
}

export default function WorksSection() {
  return (
    /* pt-[15vh] móvil, pt-[50vh] desktop */
    <section className="min-h-screen w-full px-5 max-[1199px]:px-32 max-[809px]:px-12 max-[809px]:pt-[8vh] lg:px-[12vw] pt-[15vh] lg:pt-[50vh] pb-[10vh] max-[809px]:pb-[5vh] lg:pb-[20dvh] flex flex-col items-center">
      <div className="w-full max-w-[1200px]">

        <div className="w-full h-[15vh] max-[809px]:h-[8vh] lg:h-[30vh]" />
        {/* Header de la sección con mb-10 lg:mb-32 para separarlo de la primera fila */}
        <div className="flex flex-col-reverse lg:flex-row items-start max-[1199px]:items-center lg:items-end justify-between max-[1199px]:justify-center mb-10 max-[809px]:mb-6 lg:mb-32 border-b border-[var(--fg)] pb-4 max-[809px]:pb-2 lg:pb-6 gap-4 lg:gap-0 w-full max-[1199px]:text-center">
          <span className="font-mono text-xs lg:text-sm text-[var(--accent)] max-[1199px]:text-center max-[1199px]:w-full">[ 01_CASOS_DE_ESTUDIO ]</span>
          <span className="font-syne text-2xl lg:text-3xl uppercase font-bold tracking-tighter max-[1199px]:w-full max-[1199px]:text-center">Selected Works</span>
        </div>
        {/* ESPACIO*/}
         <div className="w-full h-[10vh] pointer-events-none" />


        <div className="flex flex-col w-full">
          {projects.map((p, i) => (
            <ProjectRow key={p.number} {...p} priority={i === 0} />
          ))}
        </div>
      </div>
       {/* ESPACIO*/}
      <div className="w-full h-[10vh] pointer-events-none" />
    </section>
  )
}

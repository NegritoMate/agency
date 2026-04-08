"use client"

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HireButton from './ui/HireButton';

gsap.registerPlugin(ScrollTrigger);

export default function FooterSection() {
  const sectionRef = useRef(null);
  const [utcTime, setUtcTime] = useState('00:00:00');

  useEffect(() => {
    const updateUTC = () => setUtcTime(new Date().toISOString().substr(11, 8));
    const interval = setInterval(updateUTC, 1000);
    updateUTC();
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // REVELADO VINCULADO AL SCROLL (SCRUB)
      gsap.from('.footer-title-line', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 95%',
          end: 'top 15%',
          scrub: 1,
        },
        y: "100%",
        rotate: 2,
        opacity: 0,
        stagger: 0.1,
        ease: 'none',
      });

      // Lógica de Ticker
      gsap.to('.ticker-inner', {
        xPercent: -50,
        repeat: -1,
        duration: 20,
        ease: "none",
      });

      // Magnetic Links exclusively on Desktop
      let mm = gsap.matchMedia();
      mm.add("(min-width: 1200px)", () => {
        const magneticLinks = document.querySelectorAll('.magnetic-link');
        const cleanups = [];
        magneticLinks.forEach(link => {
          const text = link.querySelector('span') || link;
          const moveLink = (e) => {
            const rect = link.getBoundingClientRect();
            const x = e.clientX - (rect.left + rect.width / 2);
            const y = e.clientY - (rect.top + rect.height / 2);
            gsap.to(text, { x: x * 0.4, y: y * 0.4, duration: 0.3, ease: "power2.out" });
          };
          const resetLink = () => {
            gsap.to(text, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1.1, 0.4)" });
          };
          link.addEventListener('mousemove', moveLink);
          link.addEventListener('mouseleave', resetLink);
          
          cleanups.push(() => {
            link.removeEventListener('mousemove', moveLink);
            link.removeEventListener('mouseleave', resetLink);
          });
        });
        
        return () => {
            cleanups.forEach(fn => fn());
        };
      });

      // Ocultar HUD al entrar
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 90%",
        onEnter: () => gsap.to('.hud-coords-trigger', { opacity: 0, y: 20, duration: 0.5 }),
        onLeaveBack: () => gsap.to('.hud-coords-trigger', { opacity: 1, y: 0, duration: 0.5 }),
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-footer
      className="min-h-[100dvh] w-full bg-[#0E0E0D] text-white flex flex-col justify-center overflow-hidden"
    >
      {/* MAIN CONTENT - Alineación asimétrica libre de centros forzados (Math replicado del Hero) */}
      <div 
        className="footer-content-pad flex-1 flex flex-col items-start justify-center w-full pr-6 max-[1199px]:!px-32 max-[809px]:!px-12 max-[1199px]:items-center"
      >
        <div className="w-full max-w-none max-[1199px]:flex max-[1199px]:flex-col max-[1199px]:items-center">
          <h2 className="font-serif text-[clamp(3.5rem,10vw,11rem)] max-[809px]:!text-[clamp(2rem,11vw,3rem)] leading-[0.85] tracking-tighter uppercase mb-12 max-[809px]:mb-16 max-[1199px]:text-center">
            <div className="overflow-hidden">
              <span className="block footer-title-line">Let's build</span>
            </div>
            <div className="overflow-hidden">
              <span
                className="block footer-title-line text-transparent"
                style={{ WebkitTextStroke: '1px rgba(255,255,255,0.4)' }}
              >
                the next digital
              </span>
            </div>
            <div className="overflow-hidden">
              <span className="block footer-title-line">singularity.</span>
            </div>
          </h2>

          <div className="footer-reveal flex justify-start w-full max-[1199px]:justify-center">
            <HireButton />
          </div>
        </div>
      </div>

      {/* FOOTER BOTTOM BAR */}
      <div className="w-full flex max-[1199px]:flex-col flex-row justify-between items-center max-[1199px]:gap-6 mt-16 lg:mt-32 px-6 lg:px-12 pb-6 max-[1199px]:px-32 max-[809px]:px-12 overflow-hidden">
        
        {/* LINKS */}
        <div className="flex gap-8 text-xs lg:text-sm font-mono tracking-wider max-[1199px]:flex-col max-[1199px]:gap-4 max-[1199px]:text-center">
            <div className="magnetic-link cursor-pointer">
                <span className="block">INSTAGRAM</span>
            </div>
            <div className="magnetic-link cursor-pointer">
                <span className="block">X (TWITTER)</span>
            </div>
            <div className="magnetic-link cursor-pointer">
                <span className="block">LINKEDIN</span>
            </div>
        </div>

        {/* UTC TIME */}
        <div className="font-mono text-xs lg:text-sm tracking-widest opacity-60 max-[1199px]:text-center max-[1199px]:mt-4">
            CURRENT LOCAL TIME [UTC]: {utcTime}
        </div>
        
      </div>
    </section>
  );
}

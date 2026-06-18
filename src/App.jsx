import { useState, useEffect } from 'react'
import CustomCursor from './components/CustomCursor'
import HUD from './components/HUD'
import HeroSection from './components/HeroSection'
import ManifestoSection from './components/ManifestoSection'
import WorksSection from './components/WorksSection'
import CapabilitiesSection from './components/CapabilitiesSection'
import FooterSection from './components/FooterSection'

export default function App() {
  const [isDesktop, setIsDesktop] = useState(true)

  useEffect(() => {
    const mm = window.matchMedia("(min-width: 1200px)")
    setIsDesktop(mm.matches)
    const handler = (e) => setIsDesktop(e.matches)
    mm.addEventListener('change', handler)
    return () => mm.removeEventListener('change', handler)
  }, [])

  return (
    <>
      {/* Texture layers */}
      <div className="noise-layer"></div>
      <div className="grid-bg"></div>

      {/* Custom cursor conditional render: Desktop only */}
      {isDesktop && <CustomCursor />}

      {/* Fixed HUD overlay */}
      <HUD />

      {/* Main content */}
      <main id="smooth-wrapper" className="w-full overflow-hidden relative z-10">
        <div id="smooth-content" className="w-full min-h-screen">
          <HeroSection />
          <ManifestoSection />
          <WorksSection />
          <CapabilitiesSection />
          <FooterSection />
        </div>
      </main>
    </>
  )
}


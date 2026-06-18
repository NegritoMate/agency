"use client"

import { useAnimationFrame } from "framer-motion"
import { useRef } from "react"

export default function MegaGlitchCube() {
    const ref = useRef(null)

    useAnimationFrame((t) => {
        if (!ref.current) return

        // Rotación y balanceo
        const rotateX = t / 4000 * 45
        const rotateY = t / 2500 * 45
        const drift = Math.sin(t / 1500) * 15

        ref.current.style.transform = `translateY(${drift}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
    })

    // Matrices de datos coherentes con un estudio de diseño disruptivo
    const asciiLayers = [
        "DEATH\nOF THE\nTMPLT",      // Concepto central
        "UX_UI\nVISUAL\nCRAFT",      // Disciplinas
        "MOTION\nEXPERI\nENCES",    // Tu fuerte: las animaciones
        "BRUTAL\nDIGIT\nAL_SYS",    // Estética técnica
        "CREATIVE\nCODING\n//MMXXVI", // Año actual en romano
        "EXECUTE\nNARRAT\nIVE_01"    // Narrativa visual
    ]

    return (
        <div className="mega-cube-container">
            {/* Etiquetas de metadata coherentes */}
            <div className="meta-tag top-0 left-0">CORE_MANIFESTO_V3</div>

            <div className="cube-wrapper" ref={ref}>
                {["front", "left", "right", "top", "bottom", "back"].map((side, i) => (
                    <div key={side} className={`cube-face-dark ${side}`}>
                        <div className="glitch-overlay"></div>
                        <pre className="ascii-matrix">
                            {asciiLayers[i]}
                        </pre>
                        <div className="crosshair-ui" />
                    </div>
                ))}
            </div>

            <StyleSheet />
        </div>
    )
}

function StyleSheet() {
    return (
        <style>{`
        .mega-cube-container {
            perspective: 1200px;
            width: 400px;
            height: 400px;
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: visible;
        }

        .cube-wrapper {
            width: 180px;
            height: 180px;
            position: relative;
            transform-style: preserve-3d;
        }

        .cube-face-dark {
            position: absolute;
            width: 100%;
            height: 100%;
            border: 1.5px solid rgba(0, 0, 0, 0.9);
            background-color: rgba(0, 0, 0, 0.02);
            display: flex;
            align-items: center;
            justify-content: center;
            backface-visibility: visible;
            overflow: hidden;
        }

        .ascii-matrix {
            font-family: 'Space Mono', monospace;
            font-size: 14px;
            line-height: 1.1;
            color: rgba(0, 0, 0, 0.85);
            text-align: center;
            pointer-events: none;
            user-select: none;
        }

        .glitch-overlay {
            position: absolute;
            inset: 0;
            background: rgba(0,0,0,0.05);
            opacity: 0;
        }

        .cube-face-dark:hover .glitch-overlay {
            animation: glitch-flicker 0.2s infinite;
        }

        @keyframes glitch-flicker {
            0% { opacity: 0.2; transform: translateX(-5px); }
            50% { opacity: 0; transform: translateX(5px); }
            100% { opacity: 0.1; transform: translateY(-3px); }
        }

        .meta-tag {
            position: absolute;
            font-family: 'Space Mono', monospace;
            font-size: 9px;
            font-weight: bold;
            color: black;
            letter-spacing: 3px;
            opacity: 0.6;
        }

        .crosshair-ui {
            position: absolute;
            width: 20px;
            height: 20px;
            border: 0.5px solid rgba(0,0,0,0.3);
            &::before { content: ''; position: absolute; top: 50%; left: -5px; width: 30px; height: 0.5px; background: rgba(0,0,0,0.2); }
            &::after { content: ''; position: absolute; left: 50%; top: -5px; width: 0.5px; height: 30px; background: rgba(0,0,0,0.2); }
        }

        .front  { transform: rotateY(0deg) translateZ(90px); }
        .right  { transform: rotateY(90deg) translateZ(90px); }
        .back   { transform: rotateY(180deg) translateZ(90px); }
        .left   { transform: rotateY(-90deg) translateZ(90px); }
        .top    { transform: rotateX(90deg) translateZ(90px); }
        .bottom { transform: rotateX(-90deg) translateZ(90px); }

        @keyframes global-jitter {
            0% { translate: 0px 0px; }
            1% { translate: -2px 1px; }
            2% { translate: 2px -1px; }
            3% { translate: 0px 0px; }
        }
        .cube-wrapper {
            animation: global-jitter 3s infinite;
        }
    `}</style>
    )
}

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useIsHoverable from '../hooks/useIsHoverable';

gsap.registerPlugin(ScrollTrigger);

export default function CapabilitiesSection() {
    const sectionRef = useRef(null);
    const isHoverable = useIsHoverable();
    const [hoveredIndex, setHoveredIndex] = useState(-1);
    const rRef = useRef({ rX: 10, rY: -25 });

    useEffect(() => {
        // Mousemove handler — registered outside gsap.context for clean lifecycle
        const onMouseMove = (e) => {
            const core = document.getElementById('blueprint-core');
            if (!core) return;
            const xVal = (e.clientX / window.innerWidth - 0.5) * 10;
            const yVal = (e.clientY / window.innerHeight - 0.5) * -10;
            const { rX, rY } = rRef.current;

            gsap.to(core, {
                rotationY: rY + xVal,
                rotationX: rX + yVal,
                duration: 2,
                ease: "power2.out"
            });
        };

        if (isHoverable) {
            document.addEventListener('mousemove', onMouseMove);
        } else {
            const core = document.getElementById('blueprint-core');
            if (core) {
                gsap.to(core, { rotationY: "+=360", duration: 30, repeat: -1, ease: "none" });
            }
        }

        const ctx = gsap.context(() => {
            const core = document.getElementById('blueprint-core');
            if (!core) return;

            const layers = document.querySelectorAll('.blueprint-layer');
            const extrusionLayer = document.querySelector('.extrusion-layer');
            const extrusionText = document.getElementById('extrusion-text');

            const archPaths = document.querySelectorAll('.arch-path');
            const archNodes = document.querySelectorAll('.arch-node');
            const archPanels = document.querySelectorAll('.arch-panel');

            // Particles logic
            const particleContainer = document.getElementById('particle-container');
            const createParticles = () => {
                if(!particleContainer) return;
                particleContainer.innerHTML = '';
                const numParticles = Math.floor(Math.random() * 5) + 5;
                for(let i=0; i<numParticles; i++) {
                    const p = document.createElement('div');
                    p.className = 'absolute font-mono text-[6px] text-[#ffffff]';
                    if(Math.random() > 0.7) {
                        p.innerText = ['0x4F', 'NULL', 'SYS', '{}'][Math.floor(Math.random()*4)];
                    } else {
                        const size = Math.random() * 3 + 1;
                        p.style.width = `${size}px`;
                        p.style.height = `${size}px`;
                        p.className = 'particle bg-[#ffffff] rounded-full absolute pointer-events-none';
                    }
                    const startX = 100 + Math.random() * 300;
                    const startY = 100 + Math.random() * 400;
                    p.style.left = `${startX}px`;
                    p.style.top = `${startY}px`;
                    particleContainer.appendChild(p);

                    gsap.to(p, {
                        y: startY - (100 + Math.random() * 150),
                        x: startX + (Math.random() * 100 - 50),
                        opacity: 0,
                        duration: 1 + Math.random() * 1.5,
                        ease: "power1.out",
                        onComplete: () => {
                            if (p && p.parentNode) p.parentNode.removeChild(p);
                        }
                    });
                }
            };

            // Glitch hover nodes logic — only on hover-capable devices
            const nodes = document.querySelectorAll('.glitch-hover');
            if (isHoverable) {
                const handleMouseEnter = (node, index) => () => {
                    rRef.current.rX = 15; rRef.current.rY = -35;
                    setHoveredIndex(index);

                    gsap.to(layers[0], { z: -250, duration: 0.8, ease: "back.out(1.2)" });
                    gsap.to(layers[1], { z: -100, opacity: 0.2, duration: 0.8, ease: "back.out(1.2)" });
                    gsap.to(layers[2], { z: 50, duration: 0.8, ease: "back.out(1.2)" });
                    gsap.to(extrusionLayer, { z: 200, opacity: 1, duration: 0.8, ease: "back.out(1.4)" });

                    const nodeTitleElement = node.querySelector('h3');
                    if(nodeTitleElement && extrusionText) {
                        const nodeTitle = nodeTitleElement.innerText.split(' ')[0];
                        extrusionText.innerText = `${nodeTitle}_ASSEMBLY_ACTIVE`;
                    }

                    gsap.to(archPaths, { stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1, filter: 'none', duration: 0.3 });
                    gsap.to(archNodes, { fill: 'transparent', stroke: 'rgba(255,255,255,0.2)', duration: 0.3 });
                    gsap.to(archPanels, { borderColor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.3)', duration: 0.3 });

                    const activePath = document.querySelector(`.path-${index}`);
                    const activeNodes = document.querySelectorAll(`.node-${index}`);

                    if(activePath) {
                        gsap.to(activePath, {
                            stroke: '#ffffff',
                            strokeWidth: 2,
                            filter: 'url(#glow)',
                            duration: 0.5
                        });
                    }
                    if(activeNodes.length) {
                        gsap.to(activeNodes, {
                            fill: '#ffffff',
                            stroke: '#ffffff',
                            boxShadow: '0 0 10px #ffffff',
                            duration: 0.5,
                            stagger: 0.1
                        });
                    }

                    if(archPanels[0]) {
                        gsap.to(archPanels[0], { borderColor: '#ffffff', color: '#ffffff', backgroundColor: 'rgba(255,255,255,0.1)', duration: 0.3 });
                        const ind = document.querySelector('.indicator');
                        if(ind) ind.classList.replace('bg-white/50', 'bg-[#ffffff]');

                        const textElem = archPanels[0].querySelector('.text-\\[\\#c0c0c0\\]');
                        if(textElem) {
                            textElem.innerText = `EXECUTING_INDEX_0${index + 1}`;
                            textElem.classList.replace('text-[#c0c0c0]', 'text-white');
                        }
                    }
                    createParticles();
                };

                const handleMouseLeave = () => () => {
                    rRef.current.rX = 10; rRef.current.rY = -25;
                    setHoveredIndex(-1);

                    gsap.to(layers[0], { z: -150, duration: 1, ease: "power3.out" });
                    gsap.to(layers[1], { z: -50, opacity: 1, duration: 1, ease: "power3.out" });
                    gsap.to(layers[2], { z: 50, duration: 1, ease: "power3.out" });
                    gsap.to(extrusionLayer, { z: 50, opacity: 0, duration: 0.8, ease: "power3.out" });

                    gsap.to(archPaths, { stroke: 'rgba(255,255,255,0.3)', strokeWidth: 1.5, filter: 'none', duration: 0.5 });
                    gsap.to(archNodes, { fill: 'transparent', stroke: 'rgba(255,255,255,0.5)', duration: 0.5 });

                    gsap.to(archPanels, { borderColor: 'rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.8)', backgroundColor: 'rgba(0,0,0,0.6)', duration: 0.5 });
                    const ind = document.querySelector('.indicator');
                    if(ind) ind.classList.replace('bg-[#ffffff]', 'bg-white/50');
                    if(archPanels[0]) {
                        const textElem = archPanels[0].querySelector('.text-white');
                        if (textElem) textElem.classList.replace('text-white', 'text-[#c0c0c0]');
                        const lastDiv = archPanels[0].querySelector('div:last-child');
                        if (lastDiv) lastDiv.innerText = 'AWAITING_INPUT...';
                    }
                };

                nodes.forEach((node, index) => {
                    const enter = handleMouseEnter(node, index);
                    const leave = handleMouseLeave();
                    node.addEventListener('mouseenter', enter);
                    node.addEventListener('mouseleave', leave);
                });
            }

        const mm = gsap.matchMedia();

        mm.add({
            isDesktop: "(min-width: 1200px)",
            isMobile: "(max-width: 1199px)"
        }, (context) => {
            let { isDesktop } = context.conditions;

            // Entry animations
            ScrollTrigger.create({
                trigger: sectionRef.current,
                start: "top 70%",
                once: true,
                onEnter: () => {
                    const tl = gsap.timeline();
                    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#%&*/\\";
                    const targets = document.querySelectorAll('.glitch-hover .glitch-target');

                    if (isDesktop) {
                        targets.forEach((el, index) => {
                            const originalText = el.innerText || el.textContent;
                            let tracker = { progress: 0 };

                            tl.to(tracker, {
                                progress: originalText.length,
                                duration: isDesktop ? 0.6 : 0.3,
                                ease: "none",
                                onUpdate: () => {
                                    const prog = Math.floor(tracker.progress);
                                    el.innerText = originalText.split("").map((char, i) => {
                                        if(char === " ") return " ";
                                        if(i < prog) return char;
                                        return chars[Math.floor(Math.random() * chars.length)];
                                    }).join("");
                                }
                            }, index * (isDesktop ? 0.15 : 0.05)); // Stagger
                        });

                        // Desktop: Complex clipping and 3D
                        tl.fromTo(".glitch-hover", {
                            clipPath: "inset(0% 50% 0% 50%)",
                            willChange: "transform, clip-path"
                        }, {
                            clipPath: "inset(0% 0% 0% 0%)",
                            duration: 0.8,
                            stagger: 0.15,
                            ease: "power4.out",
                            clearProps: "clipPath,willChange"
                        }, 0)
                        .from(core, {
                            scale: 0.8,
                            opacity: 0,
                            rotationY: 0,
                            rotationX: 0,
                            duration: 1.5,
                            ease: "power2.out"
                        }, "-=1")
                        .from(".arch-path", {
                            strokeDasharray: 500,
                            strokeDashoffset: 500,
                            duration: 1.5,
                            stagger: 0.2,
                            ease: "power2.inOut"
                        }, "-=1")
                        .from(".arch-node", {
                            scale: 0,
                            opacity: 0,
                            duration: 0.5,
                            stagger: 0.05,
                            ease: "back.out(2)"
                        }, "-=0.5");
                    } else {
                        // Mobile: Simple Fade + Y
                        tl.from(".glitch-hover", {
                            opacity: 0,
                            y: 20,
                            duration: 0.6,
                            stagger: 0.1,
                            ease: "power2.out"
                        }, 0);
                    }
                }
            });

            return () => { };
        });

        return () => mm.revert();
        }, sectionRef);

        return () => {
            ctx.revert();
            document.removeEventListener('mousemove', onMouseMove);
        };
    }, [isHoverable]);

    return (
        <section
            ref={sectionRef}
            className="w-full min-h-screen pr-5 md:pr-8 lg:pr-6 pb-12 lg:pb-32 px-6 max-[1199px]:!px-32 max-[809px]:!px-12 flex flex-col items-start bg-[#0E0E0D] relative text-[#ffffff] overflow-hidden"
            id="capabilities"
            style={{ paddingLeft: 'max(1rem, calc(50vw - 600px + 2vw))' }}
        >
            <style dangerouslySetInnerHTML={{__html: `
                .bg-grid-layer {
                    background-size: 50px 50px;
                    background-position: center center;
                    mask-image: radial-gradient(circle at 60% 50%, black 20%, transparent 80%);
                    -webkit-mask-image: radial-gradient(circle at 60% 50%, black 20%, transparent 80%);
                }
                .preserve-3d { transform-style: preserve-3d; }
                @keyframes textGlitch {
                    0% { clip-path: inset(0 0 0 0); transform: translate(0); text-shadow: 2px 0 0 #ffffff, -2px 0 0 rgba(255,255,255,0.3); }
                    10% { clip-path: inset(20% 0 80% 0); transform: translate(-2px, 1px); }
                    20% { clip-path: inset(80% 0 5% 0); transform: translate(2px, -1px); }
                    30% { clip-path: inset(40% 0 40% 0); transform: translate(-2px, 2px); }
                    40% { clip-path: inset(10% 0 60% 0); transform: translate(2px, -2px); }
                    50% { clip-path: inset(0 0 0 0); transform: translate(0); text-shadow: none; }
                    100% { clip-path: inset(0 0 0 0); transform: translate(0); }
                }
                @media (hover: hover) {
                    .glitch-hover:hover .glitch-target {
                        animation: textGlitch 0.4s steps(2) infinite;
                        color: #ffffff;
                    }
                    .glitch-hover[data-active] .glitch-target {
                        animation: textGlitch 0.4s steps(2) infinite;
                        color: #ffffff;
                    }
                    .glitch-hover:hover .tech-pill,
                    .glitch-hover[data-active] .tech-pill {
                        transform: translateY(0) scale(1);
                        opacity: 1;
                    }
                    .glitch-hover:hover .tech-pill:nth-child(1),
                    .glitch-hover[data-active] .tech-pill:nth-child(1) { transition-delay: 0.05s; }
                    .glitch-hover:hover .tech-pill:nth-child(2),
                    .glitch-hover[data-active] .tech-pill:nth-child(2) { transition-delay: 0.1s; }
                    .glitch-hover:hover .tech-pill:nth-child(3),
                    .glitch-hover[data-active] .tech-pill:nth-child(3) { transition-delay: 0.15s; }
                    .glitch-hover:hover .tech-pill:nth-child(4),
                    .glitch-hover[data-active] .tech-pill:nth-child(4) { transition-delay: 0.2s; }

                    .glitch-hover:hover .data-popup,
                    .glitch-hover[data-active] .data-popup {
                        transform: translateX(0);
                        opacity: 1;
                        transition-delay: 0.2s;
                    }
                    .glitch-hover:hover .index-num,
                    .glitch-hover[data-active] .index-num {
                        color: #ffffff;
                    }
                }
                .wire-glow { filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.6)); }
                .wire-glow-white { filter: drop-shadow(0 0 5px rgba(255, 255, 255, 0.4)); }
                .particle {
                    position: absolute;
                    background: #ffffff;
                    border-radius: 50%;
                    pointer-events: none;
                }
                .blur-back { filter: blur(3px); opacity: 0.4; }
                .blur-mid { filter: blur(1px); opacity: 0.7; }
                .vignette {
                    background: radial-gradient(circle at 75% 50%, transparent 0%, #000000 90%);
                }
                .tech-pill {
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    transform: translateY(10px) scale(0.95);
                    opacity: 0;
                }
                .data-popup {
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    transform: translateX(-20px);
                    opacity: 0;
                    pointer-events: none;
                }
            `}} />

            {/* Top Spacer */}
            <div className="w-full h-16 lg:h-[35vh]"></div>

            <div className="w-full max-w-none flex flex-col lg:flex-row relative z-20 min-h-[60vh] lg:min-h-0">
                {/* Left Column (Content) */}
                <div className="w-full lg:w-5/12 h-full relative z-20 flex flex-col justify-center max-[1199px]:items-center">

                    <div className="mb-16 lg:mb-32 flex flex-col items-start max-[1199px]:items-center max-[1199px]:text-center max-[1199px]:w-full">
                        <span className="font-mono text-xs lg:text-sm text-[#ffffff]">[ 02_CORE_ARCHITECTURES ]</span>
                        <div className="h-6 lg:h-10"></div>
                        <h2 className="font-serif text-[3.5rem] lg:text-[5.5rem] uppercase leading-[0.85] text-white tracking-tight flex flex-col">
                            <span className="ml-2 lg:ml-4">Capa</span>
                            <span className="ml-8 lg:ml-16 italic text-[#c0c0c0]">bilities</span>
                        </h2>
                    </div>

                    <div className="flex flex-col gap-10 max-[809px]:gap-6 w-full max-w-lg mx-auto lg:mx-0 max-[1199px]:mx-auto" id="capabilities-list">

                        {/* ITEM 01 */}
                        <div className="glitch-hover relative cursor-pointer border-b border-[#333333] pb-8 lg:pb-3 max-[1199px]:text-center" data-node="0" data-active={hoveredIndex === 0 ? '' : null}>
                            <div className="flex items-end justify-between relative z-10 w-full lg:pr-0">
                                <h3 className="font-sans font-semibold text-[1.5rem] md:text-[1.75rem] lg:text-3xl tracking-tight text-[#c0c0c0] transition-colors duration-300 glitch-target leading-tight">
                                    CREATIVE DEVELOPMENT
                                </h3>
                                <span className="font-mono text-xs text-[#c0c0c0] transition-colors duration-300 mb-1 shrinks-0 index-num">01</span>
                            </div>

                            <div className="absolute left-0 -bottom-8 font-mono text-[9px] flex gap-2 z-20">
                                <span className="tech-pill bg-[#000000] border border-[#ffffff] text-[#ffffff] px-2 py-1">GSAP</span>
                                <span className="tech-pill bg-[#000000] border border-[#555555] text-[#c0c0c0] px-2 py-1">THREE.JS</span>
                                <span className="tech-pill bg-[#000000] border border-[#555555] text-[#c0c0c0] px-2 py-1">WEBGL</span>
                                <span className="tech-pill bg-[#000000] border border-[#555555] text-[#c0c0c0] px-2 py-1">REACT</span>
                            </div>

                            <div className="data-popup absolute left-0 top-[100%] lg:top-0 lg:left-[105%] font-mono text-[8px] bg-[#000000]/90 border-l-2 border-[#ffffff] p-3 min-w-[180px] backdrop-blur-md shadow-2xl z-30 opacity-0 pointer-events-none">
                                <div className="text-[#ffffff] mb-1 flex justify-between"><span>WEBGL_PERFORMANCE:</span> <span>60 FPS</span></div>
                                <div className="text-[#c0c0c0] flex justify-between mb-1"><span>ANIMATION_SYNC:</span> <span className="text-white">FLAWLESS</span></div>
                                <div className="text-[#ffffff] flex justify-between border-t border-[#333333] pt-1 mt-1"><span>CUSTOM_SHADERS:</span> <span className="animate-pulse">COMPILED</span></div>

                                <div className="mt-2 h-4 w-full flex items-end gap-1 opacity-60">
                                    <div className="w-1/6 bg-[#ffffff] h-[40%]"></div>
                                    <div className="w-1/6 bg-[#ffffff] h-[70%]"></div>
                                    <div className="w-1/6 bg-[#ffffff] h-[100%]"></div>
                                    <div className="w-1/6 bg-[#ffffff] h-[60%]"></div>
                                    <div className="w-1/6 bg-[#ffffff] h-[90%]"></div>
                                    <div className="w-1/6 bg-[#ffffff] h-[80%]"></div>
                                </div>
                            </div>
                        </div>

                        {/* ITEM 02 */}
                        <div className="glitch-hover relative cursor-pointer border-b border-[#333333] pb-8 lg:pb-3 max-[1199px]:text-center" data-node="1" data-active={hoveredIndex === 1 ? '' : null}>
                            <div className="flex items-end justify-between relative z-10 w-full lg:pr-0">
                                <h3 className="font-sans font-semibold text-[1.5rem] md:text-[1.75rem] lg:text-3xl tracking-tight text-[#c0c0c0] transition-colors duration-300 glitch-target leading-tight">
                                    HIGH-END UI/UX
                                </h3>
                                <span className="font-mono text-xs text-[#c0c0c0] transition-colors duration-300 mb-1 shrinks-0 index-num">02</span>
                            </div>
                            <div className="absolute left-0 -bottom-8 font-mono text-[9px] flex gap-2 z-20">
                                <span className="tech-pill bg-[#000000] border border-[#ffffff] text-[#ffffff] px-2 py-1">SYSTEM_DESIGN</span>
                                <span className="tech-pill bg-[#000000] border border-[#555555] text-[#c0c0c0] px-2 py-1">PROTOTYPING</span>
                                <span className="tech-pill bg-[#000000] border border-[#555555] text-[#c0c0c0] px-2 py-1">FIGMA_API</span>
                            </div>
                            <div className="data-popup absolute left-0 top-[100%] lg:top-0 lg:left-[105%] font-mono text-[8px] bg-[#000000]/90 border-l-2 border-[#ffffff] p-3 min-w-[180px] backdrop-blur-md shadow-2xl z-30 opacity-0 pointer-events-none">
                                <div className="text-[#ffffff] mb-1 flex justify-between"><span>DESIGN_SYSTEM:</span> <span>MODULAR</span></div>
                                <div className="text-[#c0c0c0] flex justify-between mb-1"><span>USER_RETENTION:</span> <span className="text-white">+ 240%</span></div>
                                <div className="text-[#ffffff] flex justify-between border-t border-[#333333] pt-1 mt-1"><span>ACCESSIBILITY_SCORE:</span> <span className="animate-pulse">100/100</span></div>
                                <div className="mt-2 w-full h-px bg-gradient-to-r from-[#ffffff] to-transparent"></div>
                                <div className="mt-1 w-3/4 h-px bg-gradient-to-r from-[#ffffff] to-transparent opacity-50"></div>
                            </div>
                        </div>

                        {/* ITEM 03 */}
                        <div className="glitch-hover relative cursor-pointer border-b border-[#333333] pb-8 lg:pb-3 max-[1199px]:text-center" data-node="2" data-active={hoveredIndex === 2 ? '' : null}>
                            <div className="flex items-end justify-between relative z-10 w-full lg:pr-0">
                                <h3 className="font-sans font-semibold text-[1.5rem] md:text-[1.75rem] lg:text-3xl tracking-tight text-[#c0c0c0] transition-colors duration-300 glitch-target leading-tight">
                                    MOTION NARRATIVE
                                </h3>
                                <span className="font-mono text-xs text-[#c0c0c0] transition-colors duration-300 mb-1 shrinks-0 index-num">03</span>
                            </div>
                            <div className="absolute left-0 -bottom-8 font-mono text-[9px] flex gap-2 z-20">
                                <span className="tech-pill bg-[#000000] border border-[#ffffff] text-[#ffffff] px-2 py-1">CHOREOGRAPHY</span>
                                <span className="tech-pill bg-[#000000] border border-[#555555] text-[#c0c0c0] px-2 py-1">EASING_MATH</span>
                                <span className="tech-pill bg-[#000000] border border-[#555555] text-[#c0c0c0] px-2 py-1">PHYSICS</span>
                            </div>
                            <div className="data-popup absolute left-0 top-[100%] lg:top-0 lg:left-[105%] font-mono text-[8px] bg-[#000000]/90 border-l-2 border-[#ffffff] p-3 min-w-[180px] backdrop-blur-md shadow-2xl z-30 opacity-0 pointer-events-none">
                                <div className="text-[#ffffff] mb-1 flex justify-between"><span>MICRO_INTERACTIONS:</span> <span>FLUID</span></div>
                                <div className="text-[#c0c0c0] flex justify-between mb-1"><span>FRAME_INTERPOLATION:</span> <span className="text-white">SMOOTH</span></div>
                                <div className="text-[#ffffff] flex justify-between border-t border-[#333333] pt-1 mt-1"><span>SCROLL_HIJACKING:</span> <span className="animate-pulse">AVOIDED</span></div>
                                <svg className="mt-2 w-full h-4 overflow-visible">
                                    <path d="M0,15 C20,-5 40,25 60,10 S80,15 100,5" fill="none" stroke="#ffffff" strokeWidth="1"></path>
                                    <circle cx="100" cy="5" r="1.5" fill="#ffffff"></circle>
                                </svg>
                            </div>
                        </div>

                        {/* ITEM 04 */}
                        <div className="glitch-hover relative cursor-pointer border-b border-[#333333] pb-8 lg:pb-3 max-[1199px]:text-center" data-node="3" data-active={hoveredIndex === 3 ? '' : null}>
                            <div className="flex items-end justify-between relative z-10 w-full lg:pr-0">
                                <h3 className="font-sans font-semibold text-[1.5rem] md:text-[1.75rem] lg:text-3xl tracking-tight text-[#c0c0c0] transition-colors duration-300 glitch-target leading-tight">
                                    DIGITAL ARCHITECTURE
                                </h3>
                                <span className="font-mono text-xs text-[#c0c0c0] transition-colors duration-300 mb-1 shrinks-0 index-num">04</span>
                            </div>
                            <div className="absolute left-0 -bottom-8 font-mono text-[9px] flex gap-2 z-20">
                                <span className="tech-pill bg-[#000000] border border-[#ffffff] text-[#ffffff] px-2 py-1">NEXT.JS</span>
                                <span className="tech-pill bg-[#000000] border border-[#555555] text-[#c0c0c0] px-2 py-1">HEADLESS_CMS</span>
                                <span className="tech-pill bg-[#000000] border border-[#555555] text-[#c0c0c0] px-2 py-1">API_MESH</span>
                            </div>
                            <div className="data-popup absolute left-0 top-[100%] lg:top-0 lg:left-[105%] font-mono text-[8px] bg-[#000000]/90 border-l-2 border-[#ffffff] p-3 min-w-[180px] backdrop-blur-md shadow-2xl z-30 opacity-0 pointer-events-none">
                                <div className="text-[#ffffff] mb-1 flex justify-between"><span>SERVER_COMPONENTS:</span> <span>CACHED</span></div>
                                <div className="text-[#c0c0c0] flex justify-between mb-1"><span>API_RESPONSE:</span> <span className="text-white">&lt; 50MS</span></div>
                                <div className="text-[#ffffff] flex justify-between border-t border-[#333333] pt-1 mt-1"><span>DATA_HYDRATION:</span> <span className="animate-pulse">INSTANT</span></div>
                                <div className="mt-2 flex gap-1 items-center">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#ffffff]"></div>
                                    <div className="w-4 h-px bg-[#555555]"></div>
                                    <div className="w-1.5 h-1.5 border border-[#ffffff]"></div>
                                    <div className="w-4 h-px bg-[#555555]"></div>
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#ffffff] animate-pulse"></div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Right Column (3D Object) - ERADICATED ON MOBILE */}
                <div className="hidden lg:flex max-[1199px]:hidden w-full lg:w-7/12 h-[350px] lg:h-full justify-center relative perspective-[1500px] lg:sticky top-0 order-last lg:order-none opacity-60 lg:opacity-100 pt-[5dvh] lg:pt-[220px]">
                    <div className="scale-[0.35] lg:scale-[0.55] origin-top">
                        <div id="blueprint-core" className="relative w-[500px] h-[600px] preserve-3d transition-transform duration-[1.5s] ease-[cubic-bezier(0.19,1,0.22,1)]" style={{transform: "rotateY(-25deg) rotateX(10deg)"}}>

                            <div className="absolute inset-0 preserve-3d blur-back transition-all duration-700 blueprint-layer" style={{transform: "translateZ(-150px)"}}>
                                <div className="w-full h-full border border-[#555555]/30 border-dashed relative">
                                    <div className="absolute top-0 left-1/4 w-px h-full bg-[#555555]/50"></div>
                                    <div className="absolute top-1/3 left-0 w-full h-px bg-[#555555]/50"></div>

                                    <div className="absolute bottom-4 right-4 font-mono text-[6px] text-[#c0c0c0] text-right leading-tight">
                                        01001000 01100101 01111000<br/>
                                        0x7F2A9C :: MEM_ALLOC<br/>
                                        SYS.BACKBONE.INIT()
                                    </div>
                                </div>
                            </div>

                            <div className="absolute inset-[-10%] preserve-3d blur-mid transition-all duration-700 blueprint-layer" style={{transform: "translateZ(-50px)"}}>
                                <svg className="w-full h-full overflow-visible wire-glow-white" viewBox="0 0 500 600" preserveAspectRatio="none">
                                    <path d="M 100 0 L 100 600 M 250 0 L 250 600 M 400 0 L 400 600" stroke="rgba(255,255,255,0.05)" strokeWidth="1"></path>
                                    <path d="M 0 150 L 500 150 M 0 300 L 500 300 M 0 450 L 500 450" stroke="rgba(255,255,255,0.05)" strokeWidth="1"></path>
                                    <path d="M 50 100 L 200 250 L 150 400 L 350 450 L 450 200" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1" vectorEffect="non-scaling-stroke"></path>
                                    <circle cx="200" cy="250" r="2" fill="white" opacity="0.3"></circle>
                                    <circle cx="150" cy="400" r="2" fill="white" opacity="0.3"></circle>
                                    <circle cx="350" cy="450" r="2" fill="white" opacity="0.3"></circle>
                                </svg>

                                <div className="absolute top-[40%] left-[65%] font-mono text-[8px] text-[#c0c0c0] border border-[#555555]/50 p-1 bg-black/40 backdrop-blur-sm">
                                    L2_NARRATIVE_NODE
                                </div>
                            </div>

                            <div className="absolute inset-0 preserve-3d transition-all duration-700 z-10 blueprint-layer" style={{transform: "translateZ(50px)"}}>
                                <svg className="absolute inset-0 w-full h-full overflow-visible" id="dynamic-wireframe">
                                    <defs>
                                        <linearGradient id="coral-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#ffffff" stopOpacity="1"></stop>
                                            <stop offset="100%" stopColor="#ffffff" stopOpacity="0"></stop>
                                        </linearGradient>
                                        <filter id="glow">
                                            <feGaussianBlur stdDeviation="3" result="coloredBlur"></feGaussianBlur>
                                            <feMerge>
                                                <feMergeNode in="coloredBlur"></feMergeNode>
                                                <feMergeNode in="SourceGraphic"></feMergeNode>
                                            </feMerge>
                                        </filter>
                                    </defs>
                                    <rect x="10%" y="15%" width="80%" height="70%" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="4 4"></rect>
                                    <g id="node-paths" className="transition-all duration-500">
                                        <path className="arch-path path-0" d="M 50 150 L 150 150 L 250 250 L 400 200" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5"></path>
                                        <path className="arch-path path-1" d="M 150 300 L 300 300 L 350 400 L 450 350" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5"></path>
                                        <path className="arch-path path-2" d="M 100 450 L 200 400 L 300 450 L 400 350 L 450 450" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5"></path>
                                        <path className="arch-path path-3" d="M 50 500 L 100 200 L 350 100 L 450 150" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5"></path>
                                    </g>
                                    <circle cx="150" cy="150" r="3" fill="none" stroke="rgba(255,255,255,0.5)" className="arch-node node-0"></circle>
                                    <circle cx="250" cy="250" r="3" fill="none" stroke="rgba(255,255,255,0.5)" className="arch-node node-0"></circle>
                                    <circle cx="300" cy="300" r="3" fill="none" stroke="rgba(255,255,255,0.5)" className="arch-node node-1"></circle>
                                    <circle cx="350" cy="400" r="3" fill="none" stroke="rgba(255,255,255,0.5)" className="arch-node node-1"></circle>
                                    <circle cx="200" cy="400" r="3" fill="none" stroke="rgba(255,255,255,0.5)" className="arch-node node-2"></circle>
                                    <circle cx="300" cy="450" r="3" fill="none" stroke="rgba(255,255,255,0.5)" className="arch-node node-2"></circle>
                                    <circle cx="100" cy="200" r="3" fill="none" stroke="rgba(255,255,255,0.5)" className="arch-node node-3"></circle>
                                    <circle cx="350" cy="100" r="3" fill="none" stroke="rgba(255,255,255,0.5)" className="arch-node node-3"></circle>
                                </svg>

                                <div className="absolute top-[25%] left-[50%] -translate-x-1/2 font-mono text-[10px] text-white/80 border border-white/20 p-2 bg-[#000000]/60 backdrop-blur-sm arch-panel panel-0 transition-all duration-300">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="w-1.5 h-1.5 bg-white/50 rounded-full indicator"></span>
                                        CORE_LOGIC_GATE
                                    </div>
                                    <div className="text-[8px] text-[#c0c0c0]">AWAITING_INPUT...</div>
                                </div>

                                <div className="absolute bottom-[25%] right-[10%] font-mono text-[9px] text-white/50 border-l border-white/20 pl-2 arch-panel panel-1 transition-all duration-300">
                                    VOL_EXTRUSION: 1.0<br/>
                                    Z_INDEX_MAP: STABLE
                                </div>
                                <div id="particle-container" className="absolute inset-0 pointer-events-none"></div>
                            </div>

                            <div className="absolute inset-10 preserve-3d border border-[#ffffff]/0 transition-all duration-700 z-20 flex items-center justify-center blueprint-layer extrusion-layer pointer-events-none" style={{transform: "translateZ(50px)", opacity: 0}}>
                                <div className="w-[80%] h-[80%] border border-[#ffffff]/40 shadow-[0_0_30px_rgba(255,255,255,0.2)] inset-0 absolute m-auto wire-glow"></div>
                                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#ffffff]"></div>
                                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#ffffff]"></div>
                                <div className="font-mono text-[#ffffff] text-xs text-center wire-glow uppercase tracking-[0.2em] font-bold" id="extrusion-text">
                                    KINETIC_ASSEMBLY_ACTIVE
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}

import { IconBeach } from "@tabler/icons-react"
import { ButtonPrimary } from "./ui/button-primary"
import { useRef, useEffect, useCallback, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import vectorSymbols from "#/assets/vector-symbols-b.png"

import slider01 from "#/assets/slider-01.jpeg"
import slider02 from "#/assets/slider-02.jpeg"
import slider03 from "#/assets/slider-03.jpeg"
import slider04 from "#/assets/slider-04.jpeg"
import slider05 from "#/assets/slider-05.jpeg"

gsap.registerPlugin(ScrollTrigger)

interface CardCarroselLocationProps {
    title: string
    image: string
}

const itemCarroselLocationData: CardCarroselLocationProps[] = [
    {
        title: "Brizza Beach Club - Vista Geral",
        image: slider01
    },
    {
        title: "Espaço de Conexão e Natureza",
        image: slider02
    },
    {
        title: "Ambiente Integrado",
        image: slider03
    },
    {
        title: "Cuidado e Bem-estar",
        image: slider04
    },
    {
        title: "Experiência All Wellness",
        image: slider05
    }
]

function CardCarroselLocation({ title, image }: CardCarroselLocationProps) {
    return (
        <div className="relative flex w-full h-full bg-white rounded-[24px] md:rounded-[32px] overflow-clip">
            <img
                className="w-full h-full object-cover pointer-events-none"
                src={image}
                alt={title}
                draggable={false}
                loading="lazy"
            />
        </div>
    )
}

const GAP = 24
const AUTO_SPEED = 0.8 // pixels per frame
const DRAG_MULTIPLIER = 1.5

export function TheLocation() {
    const sectionRef = useRef<HTMLDivElement>(null)
    const headerRef = useRef<HTMLDivElement>(null)
    const carouselWrapperRef = useRef<HTMLDivElement>(null)
    const buttonRef = useRef<HTMLDivElement>(null)

    const trackRef = useRef<HTMLDivElement>(null)
    const offsetRef = useRef(0)
    const isDraggingRef = useRef(false)
    const dragStartXRef = useRef(0)
    const dragStartOffsetRef = useRef(0)
    const velocityRef = useRef(0)
    const lastDragXRef = useRef(0)
    const lastDragTimeRef = useRef(0)
    const isPausedRef = useRef(false)
    const animFrameRef = useRef<number>(0)

    const itemCount = itemCarroselLocationData.length
    const [clientItemWidth, setClientItemWidth] = useState(360)

    // GSAP ScrollTrigger Animations
    useEffect(() => {
        const ctx = gsap.context(() => {
            // Cabeçalho do local
            gsap.from(headerRef.current, {
                y: 40,
                opacity: 0,
                duration: 1.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 60%",
                    toggleActions: "play none none reverse"
                }
            })

            // Entrada do carrossel
            gsap.from(carouselWrapperRef.current, {
                y: 60,
                opacity: 0,
                duration: 1.4,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: carouselWrapperRef.current,
                    start: "top 75%",
                    toggleActions: "play none none reverse"
                }
            })

            // Entrada do botão
            gsap.from(buttonRef.current, {
                y: 30,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: buttonRef.current,
                    start: "top 90%",
                    toggleActions: "play none none reverse"
                }
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    useEffect(() => {
        const updateWidth = () => {
            if (trackRef.current?.firstElementChild) {
                setClientItemWidth(trackRef.current.firstElementChild.getBoundingClientRect().width)
            }
        }
        // Wait one frame to let DOM styles settle
        const frame = requestAnimationFrame(updateWidth)
        window.addEventListener('resize', updateWidth)
        return () => {
            cancelAnimationFrame(frame)
            window.removeEventListener('resize', updateWidth)
        }
    }, [])

    const getCycle = useCallback(() => (clientItemWidth + GAP) * itemCount, [clientItemWidth, itemCount])

    // We render 5 copies for seamless wrapping in both directions
    const repeatedItems = [
        ...itemCarroselLocationData,
        ...itemCarroselLocationData,
        ...itemCarroselLocationData,
        ...itemCarroselLocationData,
        ...itemCarroselLocationData,
    ]

    // Normalize offset to stay within [0, cycle)
    const normalizeOffset = useCallback((val: number) => {
        const cycle = getCycle()
        const mod = val % cycle
        return mod < 0 ? mod + cycle : mod
    }, [getCycle])

    const applyTransform = useCallback(() => {
        if (trackRef.current) {
            const cycle = getCycle()
            // We offset by -2 cycles so that the "center" set is visible
            const translate = -(offsetRef.current + cycle * 2)
            trackRef.current.style.transform = `translate3d(${translate}px, 0, 0)`
        }
    }, [getCycle])

    // Animation loop: auto-scroll + momentum
    useEffect(() => {
        let lastTime = performance.now()

        const tick = (now: number) => {
            const delta = Math.min(now - lastTime, 32) // cap at ~30fps min
            lastTime = now

            if (!isDraggingRef.current) {
                if (Math.abs(velocityRef.current) > 0.1) {
                    // Momentum deceleration
                    offsetRef.current += velocityRef.current * (delta / 16)
                    velocityRef.current *= 0.95
                } else {
                    velocityRef.current = 0
                    // Auto-scroll when not paused
                    if (!isPausedRef.current) {
                        offsetRef.current += AUTO_SPEED * (delta / 16)
                    }
                }

                offsetRef.current = normalizeOffset(offsetRef.current)
            }

            applyTransform()
            animFrameRef.current = requestAnimationFrame(tick)
        }

        // Start at a centered position
        offsetRef.current = 0
        applyTransform()

        animFrameRef.current = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(animFrameRef.current)
    }, [normalizeOffset, applyTransform])

    // --- Mouse handlers ---
    const handleMouseDown = (e: React.MouseEvent) => {
        e.preventDefault()
        isDraggingRef.current = true
        velocityRef.current = 0
        dragStartXRef.current = e.clientX
        dragStartOffsetRef.current = offsetRef.current
        lastDragXRef.current = e.clientX
        lastDragTimeRef.current = performance.now()
    }

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDraggingRef.current) return
        e.preventDefault()

        const now = performance.now()
        const dx = e.clientX - lastDragXRef.current
        const dt = now - lastDragTimeRef.current

        if (dt > 0) {
            velocityRef.current = (-dx / dt) * 16 * DRAG_MULTIPLIER
        }

        lastDragXRef.current = e.clientX
        lastDragTimeRef.current = now

        const totalDx = e.clientX - dragStartXRef.current
        offsetRef.current = normalizeOffset(dragStartOffsetRef.current - totalDx * DRAG_MULTIPLIER)
        applyTransform()
    }

    const handleMouseUp = () => {
        if (!isDraggingRef.current) return
        isDraggingRef.current = false
    }

    // --- Touch handlers ---
    const handleTouchStart = (e: React.TouchEvent) => {
        isDraggingRef.current = true
        isPausedRef.current = true
        velocityRef.current = 0
        const touch = e.touches[0]
        dragStartXRef.current = touch.clientX
        dragStartOffsetRef.current = offsetRef.current
        lastDragXRef.current = touch.clientX
        lastDragTimeRef.current = performance.now()
    }

    const handleTouchMove = (e: React.TouchEvent) => {
        if (!isDraggingRef.current) return

        const touch = e.touches[0]
        const now = performance.now()
        const dx = touch.clientX - lastDragXRef.current
        const dt = now - lastDragTimeRef.current

        if (dt > 0) {
            velocityRef.current = (-dx / dt) * 16 * DRAG_MULTIPLIER
        }

        lastDragXRef.current = touch.clientX
        lastDragTimeRef.current = now

        const totalDx = touch.clientX - dragStartXRef.current
        offsetRef.current = normalizeOffset(dragStartOffsetRef.current - totalDx * DRAG_MULTIPLIER)
        applyTransform()
    }

    const handleTouchEnd = () => {
        isDraggingRef.current = false
        // Resume auto-scroll after a short delay
        setTimeout(() => {
            isPausedRef.current = false
        }, 2000)
    }

    return (
        <section id="local" ref={sectionRef} className="relative flex w-screen flex-col items-center justify-center bg-[#F8F6F2] py-[96px] md:py-[200px] overflow-hidden px-6">
            {/* Light shade at the top for contrast */}
            <div className="absolute inset-x-0 top-0 h-48 bg-linear-to-t from-[#F8F6F2] to-[#E8E1D8] pointer-events-none z-10" />

            <div className="flex flex-col w-full justify-center items-center gap-[96px]">
                <div ref={headerRef} className="flex flex-col md:flex-row justify-between items-center md:items-end w-full max-w-[384px] md:max-w-[1088px] px-6 md:px-0 gap-4 md:gap-0 z-10">
                    <div className="flex flex-col gap-4 text-center md:text-left">
                        <div className="flex items-center gap-2 justify-center md:justify-start">
                            <IconBeach className="size-5 text-secondary" />
                            <span className="text-xs text-secondary font-medium uppercase tracking-[1.8px] leading-4">Conheça o local</span>
                        </div>
                        <h1 className="text-secondary text-[48px] md:text-[64px] leading-[56px] md:leading-[70px] tracking-[-2.16px]">
                            Onde bem-estar <br />
                            <span className="italic text-primary">encontra o mar.</span>
                        </h1>
                    </div>

                    <p className="w-full text-center md:text-left max-w-[483px] text-tertiary leading-[28px] tracking-normal">
                        Localizado à beira-mar na Praia de Buraquinho, o Brizza Beach Club reúne natureza, conforto e exclusividade em um ambiente que inspira presença e renovação. O lugar perfeito para viver um dia dedicado ao seu corpo, mente e energia.
                    </p>
                </div>

                {/* Infinite Carousel — CSS translate based */}
                <div ref={carouselWrapperRef} className="w-screen relative select-none overflow-hidden z-10">
                    <div className="absolute top-0 -left-16 md:left-0 w-48 h-full bg-linear-to-r from-[#F8F6F2] to-transparent pointer-events-none z-20" />
                    <div className="absolute top-0 -right-16 md:right-0 w-48 h-full bg-linear-to-l from-[#F8F6F2] to-transparent pointer-events-none z-20" />

                    <div
                        className="cursor-grab active:cursor-grabbing"
                        onMouseDown={handleMouseDown}
                        onMouseMove={handleMouseMove}
                        onMouseUp={handleMouseUp}
                        onMouseLeave={() => {
                            handleMouseUp()
                            isPausedRef.current = false
                        }}
                        onMouseEnter={() => {
                            isPausedRef.current = true
                            velocityRef.current = 0
                        }}
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                    >
                        <div
                            ref={trackRef}
                            className="flex will-change-transform py-2"
                            style={{ gap: `${GAP}px`, paddingLeft: `calc((100% - ${clientItemWidth}px) / 2)` }}
                        >
                            {repeatedItems.map((item, index) => (
                                <div key={index} className="flex-shrink-0 w-[280px] md:w-[360px] h-[420px] md:h-[540px] transition-transform duration-300 hover:scale-[1.02]">
                                    <CardCarroselLocation {...item} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div ref={buttonRef} className="z-10">
                    <ButtonPrimary>
                        Garanta sua vaga
                    </ButtonPrimary>
                </div>

                {/* Decorative background vectors on both sides */}
                <img
                    src={vectorSymbols}
                    alt=""
                    className="absolute bottom-0 w-full h-full max-h-[390px] object-contain pointer-events-none select-none z-0"
                />
            </div>
        </section>
    )
}

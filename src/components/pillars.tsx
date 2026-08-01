import { IconBeach, IconHeart, IconPlant2, IconSun } from "@tabler/icons-react"
import type { ReactNode } from "react"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ButtonPrimary } from "./ui/button-primary"
import videoPillars1 from '#/assets/video-pillars-1.webm'
import videoPillars2 from '#/assets/video-pillars-2.webm'

gsap.registerPlugin(ScrollTrigger)

interface PillarsItem {
    icon: ReactNode
}

const PillarsIconList: PillarsItem[] = [
    {
        icon: <IconPlant2 className="size-6" />
    },
    {
        icon: <IconBeach className="size-6" />
    },
    {
        icon: <IconHeart className="size-6" />
    },
    {
        icon: <IconSun className="size-6" />
    },
]

function PillarsIcon({ icon }: PillarsItem) {
    return (
        <div className="size-[56px] rounded-full bg-linear-to-b from-[#8C9B8F]/16 to-[#8C9B8F]/0 text-[#8C9B8F] flex items-center justify-center">
            {icon}
        </div>
    )
}

export function Pillars() {
    const sectionRef = useRef<HTMLDivElement>(null)
    const leftContentRef = useRef<HTMLDivElement>(null)
    const rightContentRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animação do conteúdo da esquerda (vindo da esquerda)
            gsap.from(leftContentRef.current, {
                x: -420,
                opacity: 0,
                duration: 2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 50%", // ativa quando o topo da seção atinge 80% da altura da tela
                    toggleActions: "play none none reverse", // anima ao entrar, reverte ao rolar de volta para cima
                },
            })

            // Animação do conteúdo da direita (vindo da direita)
            gsap.from(rightContentRef.current, {
                x: 420,
                opacity: 0,
                duration: 2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 50%",
                    toggleActions: "play none none reverse",
                },
            })
        }, sectionRef)

        return () => ctx.revert() // Limpa as animações ao desmontar o componente no React
    }, [])

    return (
        <section id="sobre" ref={sectionRef} className="flex w-full items-center justify-center bg-[#F8F6F2] py-16 md:py-[200px] overflow-hidden">
            <div className="flex flex-col md:flex-row items-center justify-center gap-[64px] md:gap-[88px]">
                <div ref={leftContentRef} className="flex flex-col max-w-[500px] w-full px-6 gap-[48px] md:gap-[80px]">
                    <div>
                        <h1 className="max-w-[395px] w-full text-center md:text-start text-secondary text-[48px] md:text-[64px] leading-[56px] md:leading-[70px] tracking-tighter">
                            Um convite para <br />
                            <span className="italic text-primary">reconectar-se</span>
                        </h1>
                    </div>

                    <div className="flex flex-col w-full gap-[32px]">
                        <div className="flex justify-center md:justify-start items-center gap-4">
                            {PillarsIconList.map((item, index) => (
                                <PillarsIcon
                                    key={index}
                                    icon={item.icon}
                                />
                            ))}
                        </div>

                        <p className="text-center md:text-start text-tertiary tracking-normal leading-[28px]">
                            Em meio à rotina acelerada, encontrar tempo para cuidar de si tornou-se essencial. <br /><br />
                            O All Wellness Bahia foi criado para proporcionar uma experiência completa de equilíbrio, energia e presença. Um dia para respirar fundo, movimentar o corpo, desacelerar a mente e viver conexões que fazem sentido.
                        </p>

                        <div className="flex justify-center md:justify-start">
                            <ButtonPrimary>
                                Garanta sua vaga
                            </ButtonPrimary>
                        </div>
                    </div>
                </div>
                <div ref={rightContentRef} className="flex gap-[40px]">
                    <div className="w-full max-w-[360px] h-full max-h-[540px] rounded-[32px] overflow-hidden shadow-2xl bg-zinc-100">
                        <video
                            src={videoPillars1}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="hidden md:flex w-full max-w-[104px] h-full max-h-[104px] -mt-10 rounded-[28px] overflow-hidden shadow-2xl bg-zinc-100">
                        <video
                            src={videoPillars2}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-cover object-center"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
